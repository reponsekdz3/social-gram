import { Router } from 'express';
import { body, validationResult } from 'express-validator';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { User, Role } from '../models/index';
import { jwtSecret, jwtExpiresIn } from '../config';
import { v4 as uuidv4 } from 'uuid';

const router = Router();

router.post(
  '/signup',
  body('username').isLength({ min: 3 }).trim().escape(),
  body('email').isEmail().normalizeEmail(),
  body('password').isStrongPassword(),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { username, email, password, display_name } = req.body;
    try {
      const exists = await User.findOne({ where: { [User.sequelize.Op.or]: [{ username }, { email }] } as any });
      if (exists) return res.status(400).json({ message: 'Username or email already taken' });
      const hash = await bcrypt.hash(password, 12);
      const role = await Role.findOne({ where: { name: 'user' } });
      const user = await User.create({
        uuid: uuidv4(),
        username,
        email,
        password_hash: hash,
        display_name,
        role_id: role ? role.get('id') : 1
      });
      const token = jwt.sign({ id: user.get('id'), uuid: user.get('uuid') }, jwtSecret, { expiresIn: jwtExpiresIn });
      return res.status(201).json({ token, user: { id: user.get('id'), username: user.get('username'), email: user.get('email'), display_name: user.get('display_name') } });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ message: 'Server error' });
    }
  }
);

router.post('/login', body('email').isEmail(), body('password').notEmpty(), async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });
    const ok = await bcrypt.compare(password, user.get('password_hash') as string);
    if (!ok) return res.status(401).json({ message: 'Invalid credentials' });
    const token = jwt.sign({ id: user.get('id'), uuid: user.get('uuid') }, jwtSecret, { expiresIn: jwtExpiresIn });
    return res.json({ token, user: { id: user.get('id'), username: user.get('username'), email: user.get('email'), display_name: user.get('display_name') } });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
});

export default router;
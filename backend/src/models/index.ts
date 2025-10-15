import { Sequelize, DataTypes } from 'sequelize';
import dotenv from 'dotenv';
dotenv.config();

const sequelize = new Sequelize(
  process.env.DB_NAME || 'social_gram',
  process.env.DB_USER || 'root',
  process.env.DB_PASS || 'changeme',
  {
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT || 3306),
    dialect: 'mysql',
    logging: false,
    pool: { max: 20, min: 0, acquire: 30000, idle: 10000 }
  }
);

// Define models (User, Role, Post, Media, Comment, Like, Follow, Conversation, ConversationMember, Message, Notification, Tag, PostTag)

export const Role = sequelize.define('Role', {
  id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING(32), unique: true, allowNull: false },
  description: { type: DataTypes.STRING(255) }
}, { tableName: 'roles', underscored: true });

export const User = sequelize.define('User', {
  id: { type: DataTypes.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
  uuid: { type: DataTypes.CHAR(36), unique: true },
  username: { type: DataTypes.STRING(50), unique: true, allowNull: false },
  email: { type: DataTypes.STRING(255), unique: true, allowNull: false },
  password_hash: { type: DataTypes.STRING(255), allowNull: false },
  display_name: { type: DataTypes.STRING(100) },
  bio: { type: DataTypes.TEXT },
  avatar_url: { type: DataTypes.STRING(1024) },
  cover_url: { type: DataTypes.STRING(1024) },
  role_id: { type: DataTypes.INTEGER.UNSIGNED, defaultValue: 1 }
}, { tableName: 'users', underscored: true });

export const Post = sequelize.define('Post', {
  id: { type: DataTypes.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
  uuid: { type: DataTypes.CHAR(36), unique: true },
  user_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false },
  content: { type: DataTypes.TEXT },
  privacy: { type: DataTypes.ENUM('public', 'followers', 'private'), defaultValue: 'public' },
  pinned: { type: DataTypes.BOOLEAN, defaultValue: false },
}, { tableName: 'posts', underscored: true });

// Media
export const Media = sequelize.define('Media', {
  id: { type: DataTypes.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
  uuid: { type: DataTypes.CHAR(36), unique: true },
  owner_type: { type: DataTypes.ENUM('post', 'user', 'message'), allowNull: false },
  owner_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false },
  url: { type: DataTypes.STRING(2048), allowNull: false },
  mime_type: { type: DataTypes.STRING(255) },
  size_bytes: { type: DataTypes.BIGINT }
}, { tableName: 'media', underscored: true });

// Comments
export const Comment = sequelize.define('Comment', {
  id: { type: DataTypes.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
  uuid: { type: DataTypes.CHAR(36), unique: true },
  post_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false },
  user_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false },
  parent_comment_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: true },
  content: { type: DataTypes.TEXT, allowNull: false }
}, { tableName: 'comments', underscored: true });

// Likes
export const Like = sequelize.define('Like', {
  id: { type: DataTypes.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
  user_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false },
  target_type: { type: DataTypes.ENUM('post', 'comment'), allowNull: false },
  target_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false }
}, { tableName: 'likes', underscored: true, indexes: [{ unique: true, fields: ['user_id', 'target_type', 'target_id'] }] });

// Follows
export const Follow = sequelize.define('Follow', {
  id: { type: DataTypes.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
  follower_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false },
  followee_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false }
}, { tableName: 'follows', underscored: true, indexes: [{ unique: true, fields: ['follower_id', 'followee_id'] }] });

// Conversations & Messages
export const Conversation = sequelize.define('Conversation', {
  id: { type: DataTypes.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
  uuid: { type: DataTypes.CHAR(36), unique: true },
  title: { type: DataTypes.STRING(255) },
  is_group: { type: DataTypes.BOOLEAN, defaultValue: false }
}, { tableName: 'conversations', underscored: true });

export const ConversationMember = sequelize.define('ConversationMember', {
  id: { type: DataTypes.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
  conversation_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false },
  user_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false },
  joined_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
}, { tableName: 'conversation_members', underscored: true });

export const Message = sequelize.define('Message', {
  id: { type: DataTypes.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
  uuid: { type: DataTypes.CHAR(36), unique: true },
  conversation_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false },
  sender_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false },
  content: { type: DataTypes.TEXT },
  status: { type: DataTypes.ENUM('sent', 'delivered', 'read'), defaultValue: 'sent' }
}, { tableName: 'messages', underscored: true });

// Notifications
export const Notification = sequelize.define('Notification', {
  id: { type: DataTypes.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
  uuid: { type: DataTypes.CHAR(36), unique: true },
  user_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false },
  actor_id: { type: DataTypes.BIGINT.UNSIGNED },
  type: { type: DataTypes.STRING(50), allowNull: false },
  meta: { type: DataTypes.JSON },
  is_read: { type: DataTypes.BOOLEAN, defaultValue: false }
}, { tableName: 'notifications', underscored: true });

// Tags & post_tags
export const Tag = sequelize.define('Tag', {
  id: { type: DataTypes.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING(100), unique: true }
}, { tableName: 'tags', underscored: true });

export const PostTag = sequelize.define('PostTag', {
  post_id: { type: DataTypes.BIGINT.UNSIGNED, primaryKey: true },
  tag_id: { type: DataTypes.BIGINT.UNSIGNED, primaryKey: true }
}, { tableName: 'post_tags', underscored: true });

// Associations
Role.hasMany(User, { foreignKey: 'role_id' });
User.belongsTo(Role, { foreignKey: 'role_id' });

User.hasMany(Post, { foreignKey: 'user_id' });
Post.belongsTo(User, { foreignKey: 'user_id' });

Post.hasMany(Comment, { foreignKey: 'post_id' });
Comment.belongsTo(Post, { foreignKey: 'post_id' });

User.hasMany(Comment, { foreignKey: 'user_id' });

Post.belongsToMany(Tag, { through: PostTag, foreignKey: 'post_id' });
Tag.belongsToMany(Post, { through: PostTag, foreignKey: 'tag_id' });

Conversation.hasMany(Message, { foreignKey: 'conversation_id' });
Message.belongsTo(Conversation, { foreignKey: 'conversation_id' });

Conversation.belongsToMany(User, { through: ConversationMember, foreignKey: 'conversation_id', otherKey: 'user_id' });

User.hasMany(Notification, { foreignKey: 'user_id' });
Notification.belongsTo(User, { foreignKey: 'user_id' });

export async function initDb() {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ alter: true }); // in production use migrations
    // Seed roles
    await Role.findOrCreate({ where: { name: 'user' }, defaults: { description: 'regular user' } });
    await Role.findOrCreate({ where: { name: 'admin' }, defaults: { description: 'admin' } });
    console.log('DB connected and synced');
  } catch (err) {
    console.error('DB init error', err);
    process.exit(1);
  }
}

export default sequelize;
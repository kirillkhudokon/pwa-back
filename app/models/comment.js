import { DataTypes, Model } from 'sequelize';
import sequelize from '#app/global/sequelize.js';
import { createFindOrFailHelper } from '#app/utils/orm.js';
import Post from './post.js';
import Image from './image.js';
import User from './user.js';

class Comment extends Model {}

Comment.init(
	{
		id: {
			type: DataTypes.INTEGER,
			primaryKey: true,
			autoIncrement: true
		},
		idk: {
			type: DataTypes.STRING(32),
			allowNull: false,
			unique: true,
			validate: {
				len: [32,32]
			}
		},
		text: {
			type: DataTypes.TEXT,
			allowNull: false
		}
	},
	{
		modelName: 'Comment',
		sequelize
	}
);

Comment.belongsTo(User);
User.hasMany(Comment);

Comment.belongsTo(Post, { allowNull: true });
Post.hasMany(Comment);

Comment.belongsTo(Image, { allowNull: true });
Image.hasMany(Comment);

Comment.findByPkOrFail = createFindOrFailHelper('Comment not found');

export default Comment;
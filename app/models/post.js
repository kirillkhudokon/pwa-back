import { DataTypes, Model } from 'sequelize';
import sequelize from '#app/global/sequelize.js';
import User from './user.js';
import { createFindOrFailHelper } from '#app/utils/orm.js';

class Post extends Model {}

Post.init(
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
		url: {
			type: DataTypes.STRING(255),
			allowNull: false,
			unique: true,
			validate: {
				isAlphanumeric: true
			}
		},
		title: {
			type: DataTypes.STRING,
			allowNull: false,
			validate: {
				len: [5, 255]
			}
		},
		content: {
			type: DataTypes.TEXT,
			allowNull: false,
			validate: {
				len: [25, 1000]
			}
		},
	},
	{
		modelName: 'Post',
		sequelize
	}
);

Post.belongsTo(User);
User.hasMany(Post);

Post.findByPkOrFail = createFindOrFailHelper('Post not found');

export default Post;
import { DataTypes, Model } from 'sequelize';
import sequelize from '#app/global/sequelize.js';
import User from './user.js';

class PushSubscription extends Model {}

PushSubscription.init(
	{
		id: {
			type: DataTypes.INTEGER,
			primaryKey: true,
			autoIncrement: true
		},
		endpoint: {
			type: DataTypes.TEXT,
			allowNull: false,
			unique: true
		},
		subscription: {
			type: DataTypes.TEXT,
			allowNull: false
		}
	},
	{
		modelName: 'PushSubscription',
		sequelize
	}
);

PushSubscription.belongsTo(User);
User.hasMany(PushSubscription);

export default PushSubscription;

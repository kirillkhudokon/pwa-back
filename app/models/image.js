import { DataTypes, Model } from 'sequelize';
import sequelize from '#app/global/sequelize.js';
import { createFindOrFailHelper } from '#app/utils/orm.js';
import { IMAGES_OPTIMIZATION, IMAGES_PUBLIC_URL } from '#app/config/images.js';
import { APP_URL } from '#app/config/app.js';
import Post from './post.js';

class Image extends Model {}

Image.init(
	{
		id: {
			type: DataTypes.INTEGER,
			primaryKey: true,
			autoIncrement: true
		},
		name: {
			type: DataTypes.STRING(64),
			allowNull: false,
			unique: true  
		},
		url: {
			type: DataTypes.VIRTUAL,
			get() {
			  return `${APP_URL}${IMAGES_PUBLIC_URL}/${this.name}`;
			}
		},
		variants: {
			type: DataTypes.VIRTUAL,
			get(){
				//govnokod detected, be care 
				const weName = this.url.substring(0, this.url.lastIndexOf('.'));
				const variants = {
					base: `${weName}.webp`
				};

				for(const key in IMAGES_OPTIMIZATION){
					variants[key] = `${weName}.${key}.webp`
				}

				return variants;
			}
		}
	},
	{
		modelName: 'Image',
		sequelize
	}
);

Image.belongsTo(Post, { allowNull: true });
Post.hasMany(Image);

Image.findByPkOrFail = createFindOrFailHelper('Image not found');

export default Image;
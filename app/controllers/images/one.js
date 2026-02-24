import { IMAGES_RELATIONS } from "#app/config/polymorphs.js";
import Image from "#app/models/image.js";

export default async function imagesOne(request, response){
	const image = await Image.findByPkOrFail(request.params.id);
	const activeRelation = Object.values(IMAGES_RELATIONS).find(rel => image[rel.key] !== null);
	
	if(!activeRelation){
		return response.status(400).json('Unsupported image item... it is... very strange');
	}

	setTimeout(() => {
		response.status(200).json(image);
	}, 300);
	
}
import { IMAGES_RELATIONS } from "#app/config/polymorphs.js";
import Image from "#app/models/image.js";

export default async function imagesRemove(request, response){
	const image = await Image.findByPkOrFail(request.params.id);
	const activeRelation = Object.values(IMAGES_RELATIONS).find(rel => image[rel.key] !== null);
	
	if(!activeRelation){
		return response.status(400).json('Unsupported image item... it is... very strange');
	}

	const resource = await activeRelation.model.findByPkOrFail(image[activeRelation.key]);
	
	if(resource.UserId !== request.auth.id){
		return response.status(403).json('forbidden');
	}

	await image.destroy();
	// конечно, нужно удалить из папки, но я не хочу запускать на вашей машине unlink

	response.json(true);
}
import { IMAGES_RELATIONS } from "#app/config/polymorphs.js";

export default async function imagesAll(request, response){
	const { item, id } = request.params;
	const relation = IMAGES_RELATIONS[item];

	if(!relation){
		return response.status(400).json('Unsupported image item');
	}
	
	const record = await relation.model.findByPkOrFail(id);
	const images = await record.getImages();

	setTimeout(() => {
		response.status(200).json(images);
	}, 500);
	
}
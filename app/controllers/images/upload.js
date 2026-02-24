import { IMAGES_MIMES_TO_EXT, IMAGES_OPTIMIZATION, IMAGES_UPLOADED_DIR } from "#app/config/images.js";
import { IMAGES_RELATIONS } from "#app/config/polymorphs.js";
import Image from "#app/models/image.js";
import { copyFileSync } from 'fs'
import { nanoid } from "nanoid";
import sharp from "sharp";

export default async function imagesUpload(request, response){
	if(!request.files || !request.files.length){
		return response.status(422).json([
			[ 'image[]', 'upload', [ `No files` ] ]
		]);
	}

	const { item, id } = request.params;
	const relation = IMAGES_RELATIONS[item];

	if(!relation){
		return response.status(400).json('Unsupported image item');
	}
	
	const record = await relation.model.findByPkOrFail(id);
	
	if(record.UserId !== request.auth.id){
		return response.status(403).json('forbidden');
	}

	const images = [];

	for(let file of request.files){
		let weName = nanoid(10) + '-' + Date.now() + '.';
		let name = weName + IMAGES_MIMES_TO_EXT[file.mimetype];
		const image = await Image.create({ name, [relation.key]: record.id });
		images.push(image);
		const resolvedPath = IMAGES_UPLOADED_DIR + '/' + name;
		copyFileSync(file.path, resolvedPath);

		const wePath = IMAGES_UPLOADED_DIR + '/' + weName;

		const shartObj = sharp(resolvedPath);
		await shartObj.toFile(wePath + 'webp');

		for(const key in IMAGES_OPTIMIZATION){
			await shartObj.resize(IMAGES_OPTIMIZATION[key]).toFile(wePath + `${key}.webp`);
		}
	}

	response.json(images)
}
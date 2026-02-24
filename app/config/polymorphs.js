import Image from "#app/models/image.js"
import Post from "#app/models/post.js"

export const IMAGES_RELATIONS = {
	'post': {
		model: Post,
		key: 'PostId'
	}
}

export const COMMENTS_RELATIONS = {
	'post': {
		model: Post,
		key: 'PostId'
	},
	'image': {
		model: Image,
		key: 'ImageId'
	}
}
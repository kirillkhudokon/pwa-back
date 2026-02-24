import { COMMENTS_RELATIONS } from "#app/config/polymorphs.js";
import Comment from "#app/models/comment.js";

export default async function createComment(request, response){
	const { item, id } = request.params;
	const relation = COMMENTS_RELATIONS[item];

	if(!relation){
		return response.status(400).json('Unsupported comment item');
	}
	
	const record = await relation.model.findByPkOrFail(id);
	const { text, idk } = request.body;

	if(typeof idk !== 'string' || idk.length !== 32){
		return response.status(422).json([['idk','required string(32)']])
	}

	const commentByIdk = await Comment.findOne({ where: { idk } });
	
	if(commentByIdk){
		return response.json(commentByIdk);
	}

	const comment = await Comment.create({ idk, text, UserId: request.auth.id, [ relation.key ]: record.id });
	response.json(comment);
}
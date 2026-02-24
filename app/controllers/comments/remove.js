import Comment from "#app/models/comment.js";

export default async function commentsRemove(request, response){
	const comment = await Comment.findByPkOrFail(request.params.id);
	
	if(comment.UserId !== request.auth.id){
		return response.status(403).json('forbidden');
	}

	await comment.destroy();
	response.json(true);
}
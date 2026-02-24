import { COMMENTS_RELATIONS } from "#app/config/polymorphs.js";
import User from "#app/models/user.js";

export default async function commentsAll(request, response){
	const { item, id } = request.params;
	const relation = COMMENTS_RELATIONS[item];

	if(!relation){
		return response.status(400).json('Unsupported comment item');
	}
	
	const record = await relation.model.findByPkOrFail(id);
	const comments = await record.getComments({
		include: [ User ],
		order: [['createdAt', 'desc']]
	});

	setTimeout(() => response.status(200).json(comments), 1000);
}
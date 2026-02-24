import Image from "#app/models/image.js";
import Post from "#app/models/post.js";
import User from "#app/models/user.js";
import { tryRealIntOrDefault } from "#app/utils/numbers.js";

export default async function postsAll(request, response){
	/* 
		На велосипеде не слишком удобно делать проверки на корректность параметров.
		Очень не хватает чего-то вроде vinejs из adonis для валидации request.query
		express-validator тоже более-менее подошёл бы, но неохота подключать ради одного файла.
		Поэтому, проверки весьма объёмные и неуклюжие.
	*/
	const include = [];

	if(Array.isArray(request.query.with)){
		const allowedRelations = { images: Image, user: User };

		request.query.with.forEach(rel => {
			if(allowedRelations[rel]){
				include.push(allowedRelations[rel]);
			}
			else{
				return response.status(400).json(`Unsupported with "${rel}"`);
			}
		})
	}

	const orderDirection = request.query.order === 'desc' ? 'DESC' :
						( request.query.order === 'asc' ? 'ASC' : 'ASC' )

	const page = tryRealIntOrDefault(request.query.page, 1);
	const batch = tryRealIntOrDefault(request.query.batch, 10);
	const count = await Post.count();
	const maxPage = count > 0 ? Math.ceil(count / batch) : 1;
	
	if(page > maxPage){
		return response.status(400).json(`Page num "${page}" great than max page number = "${maxPage}"`);
	}

	const posts = await Post.findAll({
		order: [[ 'createdAt', orderDirection ]],
		limit: batch,
		offset: ( page - 1 ) * batch,
		include
	});

	setTimeout(() => {
		/* response.status(500).end(); */
		response.status(200).json({
			data: posts,
			pagination: {
				page,
				batch,
				count,
				maxPage
			}
		});
	}, 1000)
	
}

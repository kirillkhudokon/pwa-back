import Post from "#app/models/post.js";

export default async function postCreate(request, response){
	const { title, content, url, idk } = request.body;

	if(typeof idk !== 'string' || idk.length !== 32){
		return response.status(422).json([['idk','required string(32)']])
	}

	const postByIdk = await Post.findOne({ where: { idk } });

	if(postByIdk){
		return response.json(postByIdk);
	}

	const post = await Post.create({ idk, title, content, url, UserId: request.auth.id });
	response.json(post);
}
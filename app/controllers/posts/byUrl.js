import Post from "#app/models/post.js";
import User from "#app/models/user.js";

export default async function byUrl(req, resp){
	const post = await Post.findOne({
		include: [
			User
		],
		where: {
			url: req.params.url
		}
	});

	if(post == null){
		resp.status(404).json('Post not found');
	}		
	else{
		resp.status(200).json(post);
	}
}
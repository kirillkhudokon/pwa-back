import User from "#app/models/user.js";
import Post from "#app/models/post.js";
import Image from "#app/models/image.js";
import Comment from "#app/models/comment.js";
import PushSubscription from "#app/models/pushSubscription.js";

await User.sync({ alter: true });
await Post.sync({ alter: true });
await Image.sync({ alter: true });
await Comment.sync({ alter: true });
await PushSubscription.sync({ alter: true });
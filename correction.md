<!-- /////
//// 1)- a-
role :body-parser parses incoming request bodies in a middleware
b- Placement : it must be placed before route handlers because Express executes
middelware in order . if the route handlers runs first (req.body) will not have been read the data yet ...

//// 2 /// path.join automatically uses the correct destination "__dirname"

//// part3 :
(req.body) content : {title : "The value entred by user and parsed by the (body parser)"}
console.log(req.body.title)
 -->

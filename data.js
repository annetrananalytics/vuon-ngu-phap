/* NỘI DUNG GAME. Mỗi dòng trong q là một câu, các phần cách nhau bằng dấu |
   C = chọn:     C|câu có ___|đáp án đúng|các đáp án sai, cách nhau bằng dấu phẩy
   O = xếp câu:  O|câu tiếng Anh|nghĩa tiếng Việt
   F = bắt sâu:  F|câu sai|câu đúng;câu đúng khác
   T = tự gõ:    T|yêu cầu|gợi ý|đáp án;đáp án khác
   S = phân loại:S|câu|day hoặc now
   L = nhìn hình:L|động tác|động từ|đáp án;đáp án khác
   {pet} sẽ được thay bằng con vật bé chọn.
   Tô màu: {s:chủ ngữ} {b:be, trợ động từ} {v:động từ} {i:đuôi} */
const TOPICS=[
{id:'be',ch:1,name:'be ở hiện tại: am, is, are',f:'{s:I} {b:am} · {s:He, She, It} {b:is} · {s:You, We, They} {b:are}',
 ex:[['{s:I} {b:am} happy.','Con vui.'],['{s:My cat} {b:is} small.','Con mèo của con nhỏ.'],['{s:The birds} {b:are} noisy.','Những con chim ồn ào.']],
 ask:['Vì sao câu cuối dùng are?',['Vì có nhiều con chim','Vì chim ồn ào','Vì chim biết bay']],
 rule:'Con đổi chủ ngữ về bảy từ trước. I đi với am. He, She, It (một) đi với is. You, We, They đi với are.',h:'Chủ ngữ này đổi thành từ nào: he, she, it, we hay they?',ok:'Con chọn đúng am, is, are theo chủ ngữ rồi!',
 w:['Tả con vật con thích nhất.','My favourite animal is …',2,['What animal is it?','What colour is it?','Is it big or small?']],use:'\\b(am|is|are|\'s|\'m|\'re)\\b',
 say:['What is your favourite animal? Is it big or small?','Are you hungry now?'],q:`
C|My {pet} ___ very cute.|is|are,am
C|I ___ in the garden.|am|is,are
C|The flowers ___ red.|are|is,am
C|You ___ a good gardener.|are|is,am
C|It ___ hot today.|is|are,am
C|My brother and I ___ in the garden.|are|am,is
C|These trees ___ very old.|are|is,am
C|Mum and Dad ___ in the kitchen.|are|is,am
O|My {pet} is hungry.|Bạn thú của con đang đói.
O|The leaves are green.|Những chiếc lá màu xanh.
O|I am not tired.|Con không mệt.
O|Are the rabbits in the garden?|Mấy con thỏ có ở trong vườn không?
O|The pomegranate is sweet.|Quả lựu ngọt.
F|They is happy.|They are happy.
F|I is a boy.|I am a boy.
F|The dogs is noisy.|The dogs are noisy.
F|My mother beautiful.|My mother is beautiful.
F|We am at home.|We are at home.
F|He are my brother.|He is my brother.
T|Đổi thành câu hỏi|The cat is hungry.|Is the cat hungry?
T|Đổi thành câu phủ định|The frogs are big.|The frogs are not big.;The frogs aren't big.
T|Đổi thành câu hỏi|They are at school.|Are they at school?
T|Đổi thành câu phủ định|I am sad.|I am not sad.
T|Viết lại, thay The bird bằng The birds|The bird is small.|The birds are small.`},
{id:'plural',ch:1,name:'Danh từ: một và nhiều',f:'one cat → two {v:cat}{i:s} · one box → two {v:box}{i:es} · one leaf → two {v:lea}{i:ves}',
 ex:[['one tree, two {v:tree}{i:s}','một cây, hai cây'],['one leaf, many {v:lea}{i:ves}','một chiếc lá, nhiều chiếc lá'],['one mouse, three {v:mice}','một con chuột, ba con chuột']],
 ask:['Từ nào đổi hẳn chữ, không chỉ thêm -s?',['mouse thành mice','tree thành trees','cat thành cats']],
 rule:'Đa số chỉ thêm -s. Từ tận cùng s, x, ch, sh thêm -es. Vài từ đặc biệt đổi hẳn: mice, feet, teeth, children.',h:'Từ này chỉ thêm -s, thêm -es hay đổi hẳn chữ?',ok:'Con nhớ đúng dạng số nhiều rồi!',
 w:['Kể những thứ con thấy trong một khu vườn.','I can see two …',2,['How many trees?','How many birds?','What else can you see?']],use:'\\b(two|three|four|five|six|seven|eight|nine|ten|many|some)\\b',
 say:['How many leaves can you count on this plant?','One foot, two …?'],q:`
C|There are three ___ in the box.|mice|mouses,mouse
C|I have two ___.|feet|foots,foot
C|The tree has a lot of ___.|leaves|leafs,leaf
C|Five ___ are playing outside.|children|childs,child
C|She has got two ___.|watches|watchs,watch
C|I can see four ___.|butterflies|butterflys,butterfly
C|Brush your ___!|teeth|tooths,toothes
C|There is one ___ on the farm.|sheep|sheeps,sheepes
O|The mice are eating cheese.|Mấy con chuột đang ăn phô mai.
O|I have got ten fingers.|Con có mười ngón tay.
O|The babies are sleeping.|Các em bé đang ngủ.
O|Two foxes live in the forest.|Hai con cáo sống trong rừng.
F|I can see two bird.|I can see two birds.
F|There are three childs.|There are three children.
F|My foots are cold.|My feet are cold.
F|She has two baby.|She has two babies.
F|Look at the leafs!|Look at the leaves!
T|Viết từ số nhiều|one leaf, two …|leaves
T|Viết từ số nhiều|one fish tank, two fish …|tanks
T|Viết từ số nhiều|one box, five …|boxes
T|Viết từ số nhiều|one woman, two …|women
T|Viết từ số nhiều|one puppy, six …|puppies
T|Viết từ số nhiều|one tooth, many …|teeth
T|Viết từ số nhiều|one mouse, three …|mice`},
{id:'this',ch:1,name:'this, that, these, those',f:'gần: {b:this} (một), {b:these} (nhiều) · xa: {b:that} (một), {b:those} (nhiều)',
 ex:[['{b:This} is my plant.','Đây là cây của con. (một, ở gần)'],['{b:These} are my seeds.','Đây là những hạt giống của con. (nhiều, ở gần)'],['{b:Those} are her dogs.','Kia là mấy con chó của cô ấy. (nhiều, ở xa)']],
 ask:['Khi nào dùng those?',['Nhiều vật, ở xa','Một vật, ở gần','Một vật, ở xa']],
 rule:'Gần thì this (một), these (nhiều). Xa thì that (một), those (nhiều). Danh từ và be cũng phải cùng một hay cùng nhiều.',h:'Con xem: gần hay xa? một hay nhiều?',ok:'Con phân biệt gần xa, một nhiều rất rõ!',
 w:['Giới thiệu đồ vật và con vật trong nhà mình.','This is my …',2,['What is this?','Whose is it?','What are those?']],use:'\\b(this|that|these|those)\\b',
 say:['(Chỉ vào đồ vật ở gần) What are these?','(Chỉ ra xa) What is that?'],q:`
C|___ is my cat. (một, ở gần)|This|These,Those
C|___ are my seeds. (nhiều, ở gần)|These|This,That
C|___ birds are flying. (nhiều, ở xa)|Those|That,This
C|Look at ___ tree over there! (một, ở xa)|that|those,these
C|Is ___ your bike over there? (một, ở xa)|that|those,these
C|What are ___? They are seeds. (nhiều, ở gần)|these|this,that
C|These ___ my new shoes.|are|is,am
C|That ___ a tall tree.|is|are,am
O|These are my plants.|Đây là những cái cây của con.
O|That is her umbrella.|Kia là cái dù của cô ấy.
O|Those are our bikes.|Kia là mấy chiếc xe đạp của tụi con.
O|Is this your hat?|Đây có phải nón của bạn không?
O|Those trees are very old.|Những cái cây kia rất già.
F|This are my shoes.|These are my shoes.
F|These is my book.|This is my book.
F|Those flower are red.|Those flowers are red.
F|That birds are white.|Those birds are white.
F|That are our bikes.|Those are our bikes.
F|This pencils are new.|These pencils are new.
T|Viết lại với nhiều con|This is a frog.|These are frogs.
T|Viết lại với nhiều cây|That is a tree.|Those are trees.
T|Viết lại với một con|These are ducks.|This is a duck.
T|Viết lại với một bông|Those are flowers.|That is a flower.
T|Viết lại với nhiều cuốn sách|This is my book.|These are my books.`},
{id:'have',ch:1,name:'have got: có cái gì',f:'{s:I, You, We, They} {b:have got} · {s:He, She, It} {b:has got}',
 ex:[['{s:I} {b:have got} a {pet}.','Con có một bạn thú.'],['{s:She} {b:has got} long hair.','Cô ấy có tóc dài.'],['{s:They} {b:haven\'t got} a dog.','Họ không có chó.']],
 ask:['He, She, It đi với từ nào?',['has got','have got','is got']],
 rule:'He, She, It dùng has got. Còn lại dùng have got. Không có thì thêm not: haven\'t got, hasn\'t got.',h:'Chủ ngữ này đi với have hay has?',ok:'Con chọn have và has rất chuẩn!',
 w:['Tả một bạn thú: bạn ấy có những gì?','My pet has got …',2,['How many legs?','What colour eyes?','Has it got a long tail?']],use:'\\b(have|has|haven\'t|hasn\'t|\'ve|\'s) got\\b',
 say:['Have you got a pencil in your bag?','What has a cat got? (tail, ears, whiskers)'],q:`
C|My {pet} ___ got a new friend.|has|have,is
C|I ___ got two brothers.|have|has,am
C|They ___ got a big garden.|have|has,are
C|A spider ___ got eight legs.|has|have,is
C|We ___ got a parrot. (không có)|haven't|hasn't,aren't
C|___ she got a pet?|Has|Have,Is
C|___ you got any seeds?|Have|Has,Are
C|The rabbits ___ got soft ears.|have|has,are
O|He has got a new kite.|Bạn ấy có một con diều mới.
O|Have you got a pet?|Bạn có thú cưng không?
O|My turtle has got a hard shell.|Rùa của con có cái mai cứng.
O|We haven't got any milk.|Nhà mình không có sữa.
O|She has got green eyes.|Cô ấy có đôi mắt xanh.
F|She have got a cat.|She has got a cat.
F|I has got a bike.|I have got a bike.
F|He is got a robot.|He has got a robot.
F|They hasn't got a car.|They haven't got a car.;They have not got a car.
F|Have he got a dog?|Has he got a dog?
F|My dog got a long tail.|My dog has got a long tail.
T|Đổi thành câu hỏi|She has got a rabbit.|Has she got a rabbit?
T|Đổi thành câu phủ định|I have got a horse.|I haven't got a horse.
T|Đổi thành câu phủ định|He has got a sister.|He hasn't got a sister.
T|Đổi thành câu hỏi|They have got a garden.|Have they got a garden?
T|Viết lại, thay I bằng He|I have got a big fish.|He has got a big fish.`},
{id:'there',ch:1,name:'There is, There are',f:'{b:There is} + một · {b:There are} + nhiều',
 ex:[['{b:There is} a bird in the tree.','Có một con chim trên cây.'],['{b:There are} two frogs under the leaf.','Có hai con ếch dưới chiếc lá.'],['{b:Is there} a pond behind the house?','Sau nhà có cái ao nào không?']],
 ask:['Khi nào dùng There are?',['Khi có từ hai trở lên','Khi có một','Khi hỏi ở đâu']],
 rule:'Có một thì There is. Có nhiều thì There are. Câu hỏi thì đưa is, are lên trước there.',h:'Con đếm xem: một hay nhiều?',ok:'Con nhìn đúng vật đứng sau there rồi!',
 w:['Tả phòng của con hoặc khu vườn của con.','In my garden there is …',2,['What is there?','Where is it? (in, on, under, next to)','How many are there?']],use:'\\bthere( is| are|\'s| isn\'t| aren\'t)\\b',
 say:['What is there on the table?','Is there a cat under your bed?'],q:`
C|___ a snail on the leaf.|There is|There are,They are
C|___ five apples in the basket.|There are|There is,They is
C|___ any fish in the pond?|Are there|Is there,Are they
C|___ a spider in my room!|There is|There are,It has
C|There ___ any flowers in winter. (không có)|aren't|isn't,not
C|The cat is ___ the table. (ở dưới)|under|on,in
C|The ball is ___ the two trees. (ở giữa)|between|behind,on
C|The dog is ___ the door. (ở phía sau)|behind|in front of,on
O|There is a pond in our garden.|Trong vườn nhà mình có một cái ao.
O|There are three birds on the roof.|Có ba con chim trên mái nhà.
O|Is there a shop near your house?|Gần nhà bạn có tiệm nào không?
O|There are lots of leaves under the tree.|Có rất nhiều lá dưới gốc cây.
O|There isn't a lion in the garden.|Trong vườn không có con sư tử nào.
F|There is two cats.|There are two cats.
F|There are a frog in the box.|There is a frog in the box.
F|There have a tree in my garden.|There is a tree in my garden.
F|Are there a bird in the tree?|Is there a bird in the tree?
F|There is many flowers.|There are many flowers.
F|Have five ducks in the pond.|There are five ducks in the pond.
T|Đổi thành câu hỏi|There is a bee on the flower.|Is there a bee on the flower?
T|Đổi thành câu phủ định|There are sharks in the pond.|There aren't sharks in the pond.;There aren't any sharks in the pond.
T|Viết lại với two|There is a rabbit in the garden.|There are two rabbits in the garden.
T|Đổi thành câu hỏi|There are eggs in the nest.|Are there eggs in the nest?;Are there any eggs in the nest?
T|Viết lại với one|There are four trees here.|There is one tree here.`},
{id:'can',ch:1,name:'can, can\'t',f:'{s:Ai} {b:can} {v:làm gì} (động từ giữ nguyên)',
 ex:[['{s:A duck} {b:can} {v:swim}.','Vịt biết bơi.'],['{s:She} {b:can} {v:climb} trees.','Cô ấy biết leo cây.'],['{s:My {pet}} {b:can\'t} {v:read}.','Bạn thú của con không biết đọc.']],
 ask:['Sau can, động từ thế nào?',['Giữ nguyên','Thêm -s','Thêm -ing']],
 rule:'Sau can và can\'t, động từ giữ nguyên, kể cả với he, she, it.',h:'Sau can, động từ có thêm gì không?',ok:'Con nhớ giữ nguyên động từ sau can!',
 w:['Bạn thú của con biết làm gì và không biết làm gì?','My pet can …',2,['What can it do?','What can\'t it do?','Can you do it too?']],use:'\\b(can|can\'t|cannot)\\b',
 say:['Can you swim? What can your brother do?','Which animals can climb trees?'],q:`
C|A frog can ___.|jump|jumps,jumping
C|My sister can ___ a bike.|ride|rides,riding
C|A fish ___ walk.|can't|isn't,doesn't can
C|___ you help me, please?|Can|Are,Is
C|Penguins can't ___.|fly|flying,flies
C|He can ___ very fast.|run|runs,running
C|We ___ see the moon tonight.|can|are,is
C|Can she ___ the piano?|play|plays,playing
O|My duck can swim very well.|Con vịt của con bơi rất giỏi.
O|Can your dog catch a ball?|Chó của bạn có bắt được bóng không?
O|I can't find my shoes.|Con không tìm thấy giày.
O|She can speak three languages.|Cô ấy nói được ba thứ tiếng.
O|Can I water the plants?|Con tưới cây được không ạ?
F|He can swims.|He can swim.
F|She can to dance.|She can dance.
F|I can playing football.|I can play football.
F|A snake can't runs.|A snake can't run.
F|Do you can swim?|Can you swim?
F|They cans climb trees.|They can climb trees.
T|Đổi thành câu hỏi|He can cook.|Can he cook?
T|Đổi thành câu phủ định|A cow can fly.|A cow can't fly.
T|Đổi thành câu hỏi|They can sing.|Can they sing?
T|Viết lại, thêm can|She rides a horse.|She can ride a horse.
T|Đổi thành câu phủ định|I can drive a car.|I can't drive a car.`},
{id:'simple',ch:1,name:'Hiện tại đơn: việc mỗi ngày',f:'{s:I, You, We, They} {v:water} · {s:He, She, It} {v:water}{i:s}',
 ex:[['{s:I} {v:water} the plants every day.','Con tưới cây mỗi ngày.'],['{s:She} {v:water}{i:s} the plants every day.','Cô ấy tưới cây mỗi ngày.'],['{s:He} {b:doesn\'t} {v:like} onions.','Anh ấy không thích hành.']],
 ask:['Khi nào động từ thêm -s?',['Khi chủ ngữ là he, she, it','Khi chủ ngữ là I','Khi có nhiều người']],
 rule:'Thói quen là câu làm: dùng động từ, không có be. I, You, We, They giữ nguyên động từ. He, She, It (ngôi thứ ba số ít) thêm -s. Đã có don\'t, doesn\'t thì động từ trở về nguyên mẫu.',h:'Đây là thói quen, nên không cần be. Chủ ngữ có phải he, she, it không?',ok:'Con nhớ thêm -s cho he, she, it rồi!',
 w:['Mỗi ngày mẹ con làm gì?','Every day my mother …',2,['What does she do in the morning?','What does she do in the evening?','What do you do with her?']],use:'\\b(he|she|it|mother|mum|father|dad|brother|sister)( always| often| usually| never| sometimes)? \\w+s\\b',
 say:['What does Dad do every day?','What do you do before school?'],q:`
C|My mother ___ breakfast every day.|makes|make,is make
C|I ___ to school by bike.|go|goes,am go
C|The gecko ___ insects.|eats|eat,is eat
C|They ___ football on Sundays.|play|plays,are play
C|He doesn't ___ milk.|drink|drinks,drinking
C|She ___ her teeth twice a day.|brushes|brushs,brush
C|My brother and I ___ our homework after dinner.|do|does,are do
C|We ___ live in Ha Noi. (không)|don't|doesn't,aren't
O|She waters the plants every morning.|Cô ấy tưới cây mỗi buổi sáng.
O|My father cooks dinner every day.|Ba nấu bữa tối mỗi ngày.
O|Birds eat seeds and insects.|Chim ăn hạt và côn trùng.
O|He doesn't like cold weather.|Anh ấy không thích trời lạnh.
F|She wash the dishes every day.|She washes the dishes every day.
F|He is play football every Sunday.|He plays football every Sunday.
F|I am get up at six every day.|I get up at six every day.
F|My cat sleep all day.|My cat sleeps all day.
F|She doesn't likes fish.|She doesn't like fish.
F|They goes to school at seven.|They go to school at seven.
T|Viết lại, thay I bằng She|I prepare breakfast every day.|She prepares breakfast every day.
T|Đổi thành câu phủ định|He likes snakes.|He doesn't like snakes.
T|Viết lại, thay They bằng He|They get up early.|He gets up early.
T|Đổi thành câu phủ định|I drink coffee.|I don't drink coffee.
T|Viết lại, thay I bằng My brother|I watch cartoons after dinner.|My brother watches cartoons after dinner.
T|Viết lại, thay We bằng She|We hang the laundry in the morning.|She hangs the laundry in the morning.`},
{id:'ask',ch:1,name:'Hiện tại đơn: hỏi với do, does',f:'(Where) {b:do} {s:you} {v:live}? · (Where) {b:does} {s:she} {v:live}?',
 ex:[['{b:Do} {s:you} {v:like} pomegranates?','Bạn có thích lựu không?'],['{b:Does} {s:she} {v:like} pomegranates?','Cô ấy có thích lựu không?'],['Where {b:does} {s:the turtle} {v:sleep}?','Con rùa ngủ ở đâu?']],
 ask:['Có do hoặc does rồi, động từ phía sau thế nào?',['Giữ nguyên, không -s','Vẫn thêm -s','Thêm -ing']],
 rule:'Có do hoặc does thì động từ phía sau luôn giữ nguyên. I, you, we, they dùng do: Do they live here? He, she, it dùng does, chữ s đã chuyển sang does: She lives → Does she live?',h:'Con xem lại: do hay does, và động từ có còn -s không?',ok:'Con đặt câu hỏi đúng thứ tự rồi!',
 w:['Con muốn hỏi một nhà chăm sóc thú điều gì? Viết hai câu hỏi.','What does … ?',2,['What … eat?','Where … sleep?','When … ?']],use:'\\b(do|does) (you|he|she|it|they|the|your|a|we|animals|birds)\\b.*\\?',
 say:['Con hỏi mẹ một câu bắt đầu bằng What do you …','Con hỏi về ba: What does Dad …'],q:`
C|___ you like insects?|Do|Does,Are
C|___ your {pet} sleep at night?|Does|Do,Is
C|Where ___ they live?|do|does,are
C|What does he ___ for breakfast?|eat|eats,eating
C|___ does the shop open? At nine.|When|Who,Where
C|___ is that girl? She's my sister.|Who|What,Where
C|___ do you go to school? By bus.|How|When,Why
C|___ do you like cats? Because they are cute.|Why|How,Who
O|Where does the turtle sleep?|Con rùa ngủ ở đâu?
O|What do frogs eat?|Ếch ăn gì?
O|Does your father like gardening?|Ba của bạn có thích làm vườn không?
O|What time do you get up?|Bạn thức dậy lúc mấy giờ?
O|How many legs does a spider have?|Con nhện có mấy cái chân?
F|Does she likes dogs?|Does she like dogs?
F|Do he play football?|Does he play football?
F|Where you live?|Where do you live?
F|What does they eat?|What do they eat?
F|Are you like bananas?|Do you like bananas?
F|Where does he lives?|Where does he live?
T|Đổi thành câu hỏi|She likes flowers.|Does she like flowers?
T|Đổi thành câu hỏi|They live in the forest.|Do they live in the forest?
T|Đổi thành câu hỏi|He gets up early.|Does he get up early?
T|Đổi thành câu hỏi|You play the guitar.|Do you play the guitar?
T|Hỏi bằng Where|The cat sleeps on the sofa.|Where does the cat sleep?`},
{id:'now',ch:2,name:'Hiện tại tiếp diễn: đang làm',f:'{s:Ai} {b:am / is / are} {v:làm gì}{i:ing}',
 ex:[['{s:The dog} {b:is} {v:runn}{i:ing}.','Con chó đang chạy.'],['{s:I} {b:am} {v:water}{i:ing} the tree.','Con đang tưới cây.'],['{s:They} {b:are} {v:play}{i:ing} football.','Các bạn đang đá bóng.']],
 ask:['Chữ "đang" trong tiếng Anh cần mấy mảnh?',['Hai mảnh: be và -ing','Chỉ cần -ing','Chỉ cần be']],
 rule:'"Đang" cần đủ hai mảnh: am, is, are đứng trước, và -ing dính sau động từ. Thiếu một mảnh, cây không nở hoa.',h:'"Đang" cần hai mảnh. Con đếm xem có đủ be và -ing chưa?',ok:'Con nhớ đủ cả hai mảnh: be và -ing!',
 w:['Nhìn quanh nhà: mọi người và con vật đang làm gì ngay lúc này?','My mother is …',3,['Who is with you?','What are they doing?','What are you doing?']],use:'\\b(am|is|are|\'m|\'s|\'re) (not )?\\w+ing\\b',
 say:['What is Dad doing now?','What are you doing? What am I doing?'],q:`
C|Look! The swan is ___.|swimming|swim,swims
C|I ___ doing my homework now.|am|is,are
C|They ___ planting a tree.|are|is,am
C|She is ___ breakfast now.|preparing|prepare,prepares
C|Listen! The birds ___.|are singing|singing,are sing
C|What ___ you doing?|are|do,is
C|He isn't ___. He's reading.|sleeping|sleep,sleeps
L|swan:sleep|sleep|The swan is sleeping.;It is sleeping.
L|duck:swim|swim|The duck is swimming.;It is swimming.
L|frog:jump|jump|The frog is jumping.;It is jumping.
L|turtle:read|read a book|The turtle is reading a book.;It is reading a book.;The turtle is reading.;It is reading.
L|hen:eat|eat|The hen is eating.;It is eating.
L|butterfly:fly|fly|The butterfly is flying.;It is flying.
L|gecko:dance|dance|The gecko is dancing.;It is dancing.
L|iguana:run|run|The iguana is running.;It is running.
L|bird:sing|sing|The bird is singing.;It is singing.
O|My mother is hanging the laundry.|Mẹ con đang phơi đồ.
O|I am playing football with my brother.|Con đang đá bóng với em.
O|Is it raining outside?|Ngoài trời đang mưa phải không?
F|The dog running.|The dog is running.
F|She is wash the dishes now.|She is washing the dishes now.
F|I playing football now.|I am playing football now.
F|They is playing in the garden.|They are playing in the garden.
F|He is runing very fast.|He is running very fast.
F|Mum is makeing a cake.|Mum is making a cake.
T|Đổi thành câu hỏi|He is getting up.|Is he getting up?
T|Đổi thành câu phủ định|She is sleeping.|She is not sleeping.
T|Viết câu "đang làm"|My sister / draw / a flower|My sister is drawing a flower.
T|Viết câu "đang làm"|We / feed / the ducks|We are feeding the ducks.`},
{id:'was',ch:2,name:'Quá khứ tiếp diễn: lúc đó đang làm',f:'đã làm: {s:She} {v:wash}{i:ed} · {s:She} {v:got up} &nbsp; | &nbsp; lúc đó đang làm: {s:She} {b:was} {v:wash}{i:ing}',
 ex:[['{s:She} {v:prepar}{i:ed} breakfast.','Mẹ đã chuẩn bị bữa sáng. (xong rồi)'],['{s:She} {b:was} {v:prepar}{i:ing} breakfast at six.','Lúc sáu giờ mẹ đang chuẩn bị bữa sáng.'],['{s:She} {v:got up} early.','Mẹ đã dậy sớm. (get đổi thành got)']],
 ask:['Khi nào mới dùng was trước động từ?',['Khi động từ có đuôi -ing','Khi muốn nói "đã"','Với mọi động từ']],
 rule:'was không có nghĩa là "đã". Muốn nói "đã" thì đổi chính động từ: washed, got up, hung. Chỉ dùng was khi lúc đó đang làm, và động từ phải có -ing.',h:'was không phải là "đã". Con muốn nói đã xong, hay lúc đó đang làm?',ok:'Con phân biệt được "đã" và "lúc đó đang" rồi!',
 w:['Kể lại buổi sáng hôm qua của mẹ.','Yesterday my mother got up at …',3,['What time did she get up?','What did she do next?','What were you doing then?']],use:'\\b(\\w+ed|got|hung|did|went|made|ate|had|took|woke|drank|came|saw|gave|put|ran|swept)\\b|\\b(was|were) \\w+ing\\b',
 say:['What did you do after school yesterday?','What were you doing at seven o\'clock last night?'],q:`
C|Yesterday she ___ up at five.|got|was get,gets
C|She ___ breakfast yesterday morning.|prepared|was prepare,prepare
C|At six o'clock she ___ the dishes.|was washing|was wash,washing
C|Dad ___ the laundry last night.|hung|was hang,hanged
C|I was ___ football when it started to rain.|playing|play,played
C|They ___ sleeping when I came home.|were|was,are
C|He fell while he ___ a tree.|was climbing|climbing,was climb
C|We ___ a tree last week.|planted|were plant,plant
O|She washed the dishes after dinner.|Mẹ đã rửa chén sau bữa tối.
O|I was reading when Dad came home.|Con đang đọc sách thì ba về.
O|My mother got up early yesterday.|Hôm qua mẹ con đã dậy sớm.
O|He sang a song while he was cooking.|Anh ấy hát một bài trong lúc đang nấu ăn.
F|She was prepare breakfast.|She was preparing breakfast.;She prepared breakfast.
F|She was wash dishes.|She was washing dishes.;She washed dishes.;She was washing the dishes.;She washed the dishes.
F|She was get up.|She got up.;She was getting up.
F|She was hang the laundry.|She was hanging the laundry.;She hung the laundry.
F|I do my homework while I playing football.|I do my homework while I am playing football.;I do my homework while I play football.;I did my homework while I was playing football.;I was doing my homework while I was playing football.;I am doing my homework while I am playing football.
F|I was eat an apple yesterday.|I ate an apple yesterday.;I was eating an apple yesterday.
F|They was playing in the park.|They were playing in the park.
F|He was go to school.|He went to school.;He was going to school.
T|Viết câu "đã làm"|She / wash / her hands / yesterday|She washed her hands yesterday.
T|Viết câu "lúc đó đang làm"|She / wash / her hands / at six|She was washing her hands at six.
T|Viết dạng "đã" của động từ|get up → …|got up
T|Viết dạng "đã" của động từ|prepare → …|prepared
T|Viết dạng "đã" của động từ|hang (phơi đồ) → …|hung
T|Viết câu "đã làm"|I / do / my homework / last night|I did my homework last night.`},
{id:'mix',ch:2,name:'Mỗi ngày hay ngay bây giờ?',f:'every day: {s:He} {v:feed}{i:s} &nbsp; | &nbsp; now: {s:He} {b:is} {v:feed}{i:ing}',
 ex:[['{s:He} {v:feed}{i:s} the cat every day.','Mỗi ngày bạn ấy cho mèo ăn.'],['{s:He} {b:is} {v:feed}{i:ing} the cat now.','Bây giờ bạn ấy đang cho mèo ăn.'],['Look! {s:The cat} {b:is} {v:eat}{i:ing}.','Nhìn kìa! Con mèo đang ăn.']],
 ask:['Từ nào báo việc đang xảy ra?',['now, Look!, Listen!','every day, always','on Sundays']],
 rule:'every day, always, on Sundays là thói quen: không có be. now, Look!, Listen! là đang xảy ra: be + V-ing.',h:'Con tìm từ báo hiệu: every day hay now?',ok:'Con tìm đúng từ báo hiệu thời gian!',
 w:['Viết một việc con làm mỗi ngày và hai việc đang xảy ra bây giờ.','Every day I … Now I am …',3,['What do you do every day?','What are you doing now?','What is your pet doing now?']],use:'\\b(am|is|are|\'m|\'s|\'re) \\w+ing\\b',
 say:['What does Mum do every day? What is she doing now?','Mẹ nói every day hoặc now, con đặt câu.'],q:`
S|She waters the plants every day.|day
S|She is watering the plants.|now
S|The {pet} sleeps in the morning.|day
S|Look! It is climbing the tree.|now
S|We are eating pomegranates.|now
S|Dad always cooks dinner.|day
S|They play football on Sundays.|day
S|Listen! Someone is singing.|now
C|He ___ to school every day.|walks|is walking,walk
C|Shh! The baby ___.|is sleeping|sleeps,sleep
C|She usually ___ up at six.|gets|is getting,get
C|Look! It ___.|is raining|rains,rain
C|I ___ TV every evening.|watch|am watching,watches
O|I am doing my homework now.|Bây giờ con đang làm bài tập.
O|She always hangs the laundry in the morning.|Mẹ luôn phơi đồ vào buổi sáng.
O|Look! The bird is building a nest.|Nhìn kìa! Con chim đang xây tổ.
F|Look! The cat sleeps.|Look! The cat is sleeping.
F|He is play football every day.|He plays football every day.
F|I am go to school every day.|I go to school every day.
F|She washes the dishes now.|She is washing the dishes now.
F|Be quiet! I do my homework.|Be quiet! I am doing my homework.
T|Đổi sang now|He feeds the cat every day.|He is feeding the cat now.
T|Đổi sang every day|She is preparing breakfast now.|She prepares breakfast every day.
T|Đổi sang now|I water the tree every day.|I am watering the tree now.
T|Đổi sang every day|They are running now.|They run every day.`},
{id:'like',ch:2,name:'Sở thích: like + V-ing',f:'{s:I} {v:like} {v:swimm}{i:ing} · {s:She} {v:like}{i:s} {v:swimm}{i:ing} (không có be)',
 ex:[['{s:I} {v:like} {v:grow}{i:ing} flowers.','Con thích trồng hoa.'],['{s:She} {v:like}{i:s} {v:read}{i:ing}.','Cô ấy thích đọc sách.'],['{s:I} {b:am} {v:grow}{i:ing} flowers.','Con đang trồng hoa. (đang làm, nên có be)']],
 ask:['Nói sở thích có cần am, is, are không?',['Không cần','Luôn cần','Chỉ cần với she']],
 rule:'Nói sở thích: like + V-ing, không có be. Đang làm mới cần be.',h:'Đây là sở thích, không phải đang làm. Có cần be không?',ok:'Con nhớ sở thích thì không cần be!',
 w:['Con và một người trong nhà thích làm gì?','I like … My brother likes …',3,['What do you like doing?','What does he or she like doing?','What do you like doing together?']],use:'\\b(like|likes|love|loves|enjoy|enjoys)( \\w+)? \\w+ing\\b',
 say:['What do you like doing after school?','What does your brother like doing?'],q:`
C|I like ___ trees.|planting|am planting,planted
C|She ___ reading.|likes|is like,like
C|They love ___ with their dog.|playing|plays,are playing
C|My {pet} ___ playing.|likes|is like,like
C|Do you like ___?|drawing|draws,are drawing
C|He ___ cooking. (không thích)|doesn't like|isn't like,not likes
C|We ___ watching birds.|enjoy|are enjoy,enjoys
O|I like growing pomegranates.|Con thích trồng lựu.
O|My brother loves playing with animals.|Em con rất thích chơi với con vật.
O|Do you like taking photos?|Bạn có thích chụp hình không?
O|She doesn't like getting up early.|Cô ấy không thích dậy sớm.
O|My father enjoys cooking for us.|Ba thích nấu ăn cho cả nhà.
F|I am like swimming.|I like swimming.
F|She is likes dancing.|She likes dancing.
F|He like playing chess.|He likes playing chess.
F|They like play football.|They like playing football.;They like to play football.
F|I like am reading.|I like reading.
F|Are you like singing?|Do you like singing?
T|Viết câu sở thích|I / like / ride / my bike|I like riding my bike.;I like to ride my bike.
T|Viết câu sở thích|My mother / love / water / the plants|My mother loves watering the plants.;My mother loves to water the plants.
T|Đổi thành câu hỏi|You like drawing.|Do you like drawing?
T|Đổi thành câu phủ định|I like washing dishes.|I don't like washing dishes.
T|Viết lại, thay I bằng He|I like feeding ducks.|He likes feeding ducks.
T|Viết câu sở thích|We / enjoy / swim|We enjoy swimming.`}
];
const ERR={noBe:['Thiếu am, is, are, was','Mảnh be đi đâu rồi con? "Đang" cần cả be và -ing.','The dog running → The dog is running'],
noIng:['Có be nhưng thiếu -ing','Có be rồi mà động từ chưa có đuôi -ing.','She is wash → She is washing'],
wasBase:['Dùng was như chữ "đã"','was không phải là "đã". Đã xong thì đổi động từ. Lúc đó đang làm thì was + V-ing.','She was get up → She got up'],
wrongBe:['Sai am, is, are','Con đổi chủ ngữ về bảy từ I, you, he, she, it, we, they, rồi xem từ đó đi với be nào.','They is → They are'],
extraBe:['Thừa be','Câu này không cần am, is, are đâu con.','I am like → I like'],
spell:['Sai chính tả đuôi -ing','Con xem lại chính tả: có gấp đôi chữ hay bỏ chữ e không?','runing → running'],
s:['Quên hoặc thừa -s','Con xem lại đuôi -s. Chủ ngữ có phải he, she, it không? Trước động từ đã có do, does, did hay can chưa?','She like → She likes'],
other:['Lỗi khác','','']};
const MOM=['Ba mẹ nói "The cat sleeping." rồi chờ con bắt lỗi. Con đúng thì ba mẹ nói lại câu đúng.','Lúc ăn cơm, ba mẹ hỏi "What are you eating?" và để con hỏi lại ba mẹ.','Ba mẹ nhờ con dạy lại: "Khi nào thì động từ phải có -ing vậy con?"','Trước giờ ngủ, ba mẹ hỏi "What did you do today?" Con trả lời hai câu có động từ ở dạng "đã".','Ba mẹ nói "She was get up." và hỏi con: was có phải là "đã" không?','Ba mẹ và con cùng tưới cây. Con tả việc đang làm bằng tiếng Anh.','Con làm thầy giáo: nói một câu sai để ba mẹ sửa.','Ba mẹ chỉ vào một người trong nhà, con nói người đó đang làm gì.','Ba mẹ đọc một bài trong nhật ký, khen đúng một điều cụ thể và chọn một lỗi để sửa.','Hai anh em đố nhau: một bạn diễn tả hành động, bạn kia nói câu "You are …ing".'];


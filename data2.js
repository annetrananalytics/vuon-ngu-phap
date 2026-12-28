/* CHẶNG 3 (Movers) và CHẶNG 4 (Flyers). Cách ghi giống data.js */
TOPICS.push(
{id:'ped',ch:2,name:'Quá khứ đơn: was, were và -ed',f:'{s:I, He, She, It} {b:was} · {s:You, We, They} {b:were} · {s:We} {v:plant}{i:ed} a tree',
 ex:[['{s:The seed} {b:was} tiny.','Hạt giống lúc đó bé xíu.'],['{s:The leaves} {b:were} wet.','Những chiếc lá lúc đó ướt.'],['{s:We} {v:plant}{i:ed} it last week.','Tuần trước mình đã trồng nó.']],
 ask:['Câu nào nói về một việc làm đã xong?',['We planted it last week.','The seed was tiny.','The leaves were wet.']],
 rule:'Tả người, vật lúc trước thì dùng was, were. Kể việc đã làm thì động từ thêm -ed, giống nhau cho mọi ngôi, không có was đứng trước.',h:'Câu này tả người, vật hay kể một việc đã làm?',ok:'Con chọn đúng was, were và đuôi -ed!',
 w:['Kể về cuối tuần trước ở công viên.','Last weekend we …',3,['Who was with you?','What was the weather like?','What did you play?']],use:'\\b(was|were|\\w+ed)\\b',
 say:['Where were you yesterday afternoon?','Was it hot or cold this morning?'],q:`
C|Yesterday it ___ very hot.|was|were,is
C|My cousins ___ at the park last Sunday.|were|was,are
C|We ___ in the pond with Dad last weekend.|fished|was fish,fish
C|She ___ the flowers yesterday.|watered|was water,waters
C|The ducks ___ hungry this morning.|were|was,be
C|He ___ his bike to school yesterday because it was broken.|carried|carryed,was carry
C|It ___ raining, so we went home.|started|starts,was start
C|There ___ a rainbow after the rain.|was|were,did
O|The baby birds were very hungry.|Những chú chim non rất đói.
O|We played in the park last Saturday.|Thứ Bảy tuần trước mình chơi ở công viên.
O|My grandfather planted this mango tree.|Ông của con đã trồng cây xoài này.
O|The turtle stopped near the pond.|Con rùa dừng lại gần cái ao.
F|We was at home last night.|We were at home last night.
F|I play football yesterday.|I played football yesterday.
F|The swans was beautiful.|The swans were beautiful.
F|She was help her mother yesterday.|She helped her mother yesterday.;She was helping her mother yesterday.
F|The frog jumpped into the water.|The frog jumped into the water.
F|He stoped at the gate.|He stopped at the gate.
T|Viết dạng quá khứ|carry → …|carried
T|Viết dạng quá khứ|dance → …|danced
T|Viết dạng quá khứ|stop → …|stopped
T|Đổi sang yesterday|I am tired today.|I was tired yesterday.
T|Đổi sang yesterday|They walk to school every day.|They walked to school yesterday.
T|Viết câu "đã làm"|We / visit / our grandparents / last Sunday|We visited our grandparents last Sunday.`},
{id:'pirr',ch:2,name:'Quá khứ đơn: động từ bất quy tắc',f:'go → {v:went} · eat → {v:ate} · see → {v:saw} · take → {v:took} · fly → {v:flew}',
 ex:[['{s:We} {v:went} to the park.','Mình đã đi công viên. (go)'],['{s:The hen} {v:ate} all the rice.','Con gà mái đã ăn hết gạo. (eat)'],['{s:I} {v:saw} a swan on the pond.','Con đã thấy một con thiên nga trên ao. (see)']],
 ask:['Các động từ này có thêm -ed không?',['Không, chúng đổi hẳn chữ','Có, luôn thêm -ed','Chỉ thêm với he, she']],
 rule:'Một số động từ đổi hẳn chữ ở quá khứ. Con học theo cặp: go, went; eat, ate; see, saw. Không viết goed hay eated.',h:'Động từ này thuộc nhóm đổi hẳn chữ. Dạng quá khứ của nó là gì?',ok:'Con nhớ đúng dạng quá khứ đặc biệt!',
 w:['Kể một chuyến đi chơi con nhớ nhất.','One day we went to …',3,['Where did you go?','What did you see?','What did you eat?']],use:'\\b(went|ate|saw|had|took|came|made|got|gave|found|ran|swam|flew|drank|bought|caught|did|rode|wrote|read|sat|slept|told|thought|put|fell|said)\\b',
 say:['What did you eat for breakfast? (I ate …)','What did you see on the way to school today?'],q:`
C|We ___ to the zoo last month.|went|goed,go
C|The cat ___ the fish!|ate|eated,was eat
C|I ___ a ladybird on the leaf.|saw|seed,seen
C|She ___ a photo of the butterfly.|took|taked,takes
C|The bird ___ away.|flew|flyed,fly
C|They ___ in the lake yesterday.|swam|swimmed,swim
C|My mum ___ me a new book.|gave|gived,give
C|Dad ___ some seeds at the market.|bought|buyed,buy
O|The hen ate all the rice.|Con gà mái đã ăn hết gạo.
O|We found a snail under the leaf.|Mình tìm thấy một con ốc sên dưới chiếc lá.
O|My brother caught a big fish.|Em con đã bắt được một con cá to.
O|I had breakfast at seven o'clock.|Con đã ăn sáng lúc bảy giờ.
F|He goed to school by bus.|He went to school by bus.
F|I was see a big bird.|I saw a big bird.
F|She drinked some water.|She drank some water.
F|We buyed two mangoes.|We bought two mangoes.
F|The dog runned after the ball.|The dog ran after the ball.
F|They was sleep in a tent.|They slept in a tent.;They were sleeping in a tent.
T|Viết dạng quá khứ|write → …|wrote
T|Viết dạng quá khứ|come → …|came
T|Viết dạng quá khứ|make → …|made
T|Viết dạng quá khứ|fall → …|fell
T|Đổi sang yesterday|I ride my bike every day.|I rode my bike yesterday.
T|Đổi sang yesterday|She gets up early every day.|She got up early yesterday.`},
{id:'pdid',ch:2,name:'Quá khứ đơn: hỏi, phủ định với did',f:'{b:Did} {s:you} {v:see} it? · {s:I} {b:didn\'t} {v:see} it.',
 ex:[['{b:Did} {s:the cat} {v:sleep}?','Con mèo có ngủ không?'],['{s:It} {b:didn\'t} {v:sleep}.','Nó đã không ngủ.'],['Where {b:did} {s:you} {v:go}?','Bạn đã đi đâu?']],
 ask:['Có did rồi, động từ thế nào?',['Trở về nguyên mẫu','Vẫn ở dạng quá khứ','Thêm -ing']],
 rule:'Did đã mang nghĩa quá khứ, nên động từ phía sau trở về nguyên mẫu: Did you go, không phải Did you went.',h:'Đã có did rồi thì động từ có cần ở dạng quá khứ nữa không?',ok:'Con nhớ trả động từ về nguyên mẫu sau did!',
 w:['Viết ba câu hỏi để hỏi bạn về kỳ nghỉ của bạn ấy.','Did you … ?',3,['Where did you go?','What did you do?','Who did you go with?']],use:'\\bdid(n\'t)?\\b',
 say:['Did you sleep well last night?','What did you do at school today?'],q:`
C|___ you see the swan?|Did|Do,Were
C|She didn't ___ to the party.|come|came,coming
C|Where ___ they go last summer?|did|do,were
C|Did he ___ his homework?|do|did,done
C|I ___ like the soup. It was cold.|didn't|wasn't,don't was
C|What did you ___ for lunch?|have|had,having
C|___ the birds fly away?|Did|Were,Was
C|We didn't ___ any milk yesterday.|buy|bought,buys
O|Did you feed the ducks?|Con đã cho vịt ăn chưa?
O|I didn't see the snail.|Con đã không thấy con ốc sên.
O|What time did you go to bed?|Con đi ngủ lúc mấy giờ?
O|Why did the frog jump into the pond?|Vì sao con ếch nhảy xuống ao?
F|Did you went to school yesterday?|Did you go to school yesterday?
F|He didn't ate his dinner.|He didn't eat his dinner.
F|Where you went last Sunday?|Where did you go last Sunday?
F|I wasn't see the film.|I didn't see the film.
F|Do you play football yesterday?|Did you play football yesterday?
F|What did she bought?|What did she buy?
T|Đổi thành câu hỏi|They played tennis.|Did they play tennis?
T|Đổi thành câu hỏi|She made a cake.|Did she make a cake?
T|Đổi thành câu phủ định|I saw a gecko.|I didn't see a gecko.
T|Đổi thành câu phủ định|We went to the beach.|We didn't go to the beach.
T|Hỏi bằng Where|He found the ball in the garden.|Where did he find the ball?
T|Hỏi bằng What|She ate a mango.|What did she eat?`},
{id:'comp',ch:3,name:'So sánh hơn và nhất',f:'{v:tall}{i:er} than · the {v:tall}{i:est} · {b:more} beautiful than · {b:the most} beautiful',
 ex:[['The swan is {v:bigg}{i:er} than the duck.','Thiên nga to hơn vịt.'],['The butterfly is {b:more} beautiful than the snail.','Con bướm đẹp hơn con ốc sên.'],['This is {b:the} {v:old}{i:est} tree in the park.','Đây là cái cây già nhất công viên.']],
 ask:['Khi nào dùng more?',['Khi tính từ dài','Khi tính từ ngắn','Khi so sánh nhất']],
 rule:'Tính từ ngắn thêm -er, -est. Tính từ dài dùng more, the most. Đặc biệt: good, better, the best; bad, worse, the worst.',h:'Tính từ này ngắn hay dài? So sánh hai vật hay tất cả?',ok:'Con so sánh rất chính xác!',
 w:['So sánh hai con vật con thích.','The … is bigger than the …',3,['Which one is bigger?','Which one is faster?','Which one is the most beautiful?']],use:'\\b(\\w+er than|more \\w+|the \\w+est|the most|better|the best|worse|the worst)\\b',
 say:['Who is taller, you or your brother?','What is the best fruit?'],q:`
C|A swan is ___ than a duck.|bigger|biger,more big
C|This is the ___ tree in the park.|tallest|taller,most tall
C|English is ___ than maths for me.|easier|easyer,more easy
C|The butterfly is ___ beautiful than the ladybird.|more|most,much
C|My drawing is good, but yours is ___.|better|gooder,more good
C|Today is the ___ day of the year!|hottest|hotest,hotter
C|A snail is ___ than a turtle.|slower|more slow,slowest
C|This is the ___ exciting story in the book.|most|more,best
O|My brother is stronger than me.|Em con khỏe hơn con.
O|The turtle is the slowest animal here.|Con rùa là con vật chậm nhất ở đây.
O|Pomelos are heavier than mangoes.|Bưởi nặng hơn xoài.
O|This is the best day of my life!|Đây là ngày tuyệt nhất đời con!
F|My tree is more tall than yours.|My tree is taller than yours.
F|She is the most young in the family.|She is the youngest in the family.
F|Cats are smaller as dogs.|Cats are smaller than dogs.
F|This book is interestinger than that one.|This book is more interesting than that one.
F|He is the better player in the team.|He is the best player in the team.
F|The pond is biger today.|The pond is bigger today.
T|Viết dạng so sánh hơn|happy → …|happier
T|Viết dạng so sánh hơn|bad → …|worse
T|Viết dạng so sánh nhất|big → the …|biggest
T|Viết câu so sánh hơn|A lake / big / a pond|A lake is bigger than a pond.
T|Viết câu so sánh hơn|Roses / beautiful / leaves|Roses are more beautiful than leaves.
T|Viết câu so sánh hơn|My cat / fat / your cat|My cat is fatter than your cat.`},
{id:'must',ch:3,name:'must, have to, could',f:'{s:You} {b:must} {v:close} the gate · {s:She} {b:has to} {v:go} · {s:We} {b:had to} {v:wait} · {s:I} {b:could} {v:swim}',
 ex:[['{s:You} {b:must} {v:close} the gate.','Con phải đóng cổng.'],['{s:She} {b:has to} {v:feed} the hens.','Bạn ấy phải cho gà ăn.'],['{s:I} {b:could} {v:swim} when I was five.','Lúc năm tuổi con đã biết bơi.']],
 ask:['Sau must và could, động từ thế nào?',['Giữ nguyên','Thêm to','Thêm -s']],
 rule:'must và could đi thẳng với động từ nguyên mẫu, không có to. have to thì có to; với he, she, it là has to; quá khứ là had to.',h:'Con xem: must không có to, còn have to thì có to.',ok:'Con dùng đúng must, have to, could rồi!',
 w:['Viết nội quy cho khu vườn của con.','You must …',3,['What must you do?','What mustn\'t you do?','What do you have to do every day?']],use:'\\b(must|mustn\'t|have to|has to|had to|could|couldn\'t)\\b',
 say:['What do you have to do before school?','What could you do when you were five?'],q:`
C|You ___ pick the flowers! (không được)|mustn't|don't must,not must
C|She ___ do her homework before dinner.|has to|have to,must to
C|I ___ get up early yesterday.|had to|have to,must to
C|You must ___ quiet in the library.|be|to be,are
C|When I was four, I ___ ride a bike. (chưa biết)|couldn't|can't,didn't could
C|We ___ wear a hat because it's sunny.|have to|has to,must to
C|He could ___ when he was six.|swim|swam,to swim
C|Do you ___ water the plants every day?|have to|has to,must
O|You must wash your hands before lunch.|Con phải rửa tay trước bữa trưa.
O|We had to wait for the bus.|Mình đã phải chờ xe buýt.
O|My grandmother could climb trees.|Hồi xưa bà con biết leo cây.
O|You mustn't feed the swans.|Con không được cho thiên nga ăn.
F|You must to close the door.|You must close the door.
F|She have to help her dad.|She has to help her dad.
F|I must went home early yesterday.|I had to go home early yesterday.
F|He could swims very well.|He could swim very well.
F|We has to be careful.|We have to be careful.
F|You don't must run here.|You mustn't run here.;You must not run here.
T|Đổi sang yesterday|I have to feed the cat.|I had to feed the cat yesterday.;I had to feed the cat.
T|Viết lại, thay I bằng He|I have to go now.|He has to go now.
T|Đổi thành câu phủ định|You must touch it.|You mustn't touch it.
T|Đổi sang quá khứ|I can't find my shoes.|I couldn't find my shoes.
T|Đổi thành câu hỏi|You have to go.|Do you have to go?
T|Đổi thành câu phủ định|She could read when she was three.|She couldn't read when she was three.`},
{id:'adv',ch:3,name:'Làm như thế nào, bao lâu một lần',f:'quick → {v:quick}{i:ly} · {s:He} {b:always} {v:runs} {v:quick}{i:ly}',
 ex:[['The rabbit {v:jumped} {v:quick}{i:ly}.','Con thỏ nhảy nhanh.'],['She {v:sings} {v:beautiful}{i:ly}.','Cô ấy hát hay.'],['{s:He} {b:always} {v:feeds} the ducks.','Bạn ấy luôn cho vịt ăn.']],
 ask:['Từ always đứng ở đâu?',['Trước động từ chính','Cuối câu','Sau động từ chính']],
 rule:'Tả cách làm thì thêm -ly vào tính từ. Đặc biệt: good thành well; fast và hard giữ nguyên. always, often, never đứng trước động từ chính, sau be.',h:'Từ này tả cách làm một việc, hay tả một người, vật?',ok:'Con dùng trạng từ đúng chỗ rồi!',
 w:['Tả các bạn thú làm mọi việc như thế nào.','The snail walks slowly …',3,['How does the turtle walk?','How does the bird sing?','What does your pet always do?']],use:'\\b(\\w+ly|well|fast|hard|always|often|usually|never|sometimes)\\b',
 say:['Do you run fast or slowly?','What do you never eat?'],q:`
C|The snail moves very ___.|slowly|slow,slower
C|She plays the piano ___.|well|good,goodly
C|He is a ___ swimmer.|quick|quickly,quicklier
C|Please talk ___. The baby is sleeping.|quietly|quiet,quieter
C|The horse can run very ___.|fast|fastly,fastest
C|I ___ late for school.|am never|never am,never
C|They ___ football after school.|often play|play often always,often plays
C|The children laughed ___.|loudly|loud,louder
O|The bird sang beautifully this morning.|Sáng nay con chim hót rất hay.
O|I always brush my teeth before bed.|Con luôn đánh răng trước khi ngủ.
O|He carefully carried the eggs.|Bạn ấy cẩn thận mang mấy quả trứng.
O|We are never bored in the park.|Ở công viên mình không bao giờ chán.
F|She sings beautiful.|She sings beautifully.
F|He plays football very good.|He plays football very well.
F|I go always to school by bike.|I always go to school by bike.
F|The turtle walked slow.|The turtle walked slowly.
F|He runs very fastly.|He runs very fast.
F|She always is happy.|She is always happy.
T|Viết trạng từ|careful → …|carefully
T|Viết trạng từ|happy → …|happily
T|Viết trạng từ|good → …|well
T|Thêm often vào câu|We visit our grandma.|We often visit our grandma.
T|Thêm never vào câu|He is late.|He is never late.
T|Thêm quick ở dạng đúng|The frog jumped into the water.|The frog jumped quickly into the water.;The frog jumped into the water quickly.;The frog quickly jumped into the water.`},
{id:'toinf',ch:3,name:'to + động từ: muốn làm gì, để làm gì',f:'{s:I} {v:want} {b:to} {v:plant} a tree · I went out {b:to} {v:water} it',
 ex:[['{s:I} {v:want} {b:to} {v:see} the swans.','Con muốn xem thiên nga.'],['{s:She} {v:went} outside {b:to} {v:water} the plants.','Bạn ấy ra ngoài để tưới cây.'],['{s:Dad} {v:asked} me {b:to} {v:help} him.','Ba nhờ con giúp ba.']],
 ask:['Trong câu thứ hai, to có nghĩa là gì?',['để','đến','cũng']],
 rule:'want, start, learn, need đi với to + động từ nguyên mẫu. to còn dùng để nói mục đích: đi ra ngoài để tưới cây.',h:'Con xem sau want đã có to và động từ nguyên mẫu chưa?',ok:'Con dùng to + động từ rất chuẩn!',
 w:['Cuối tuần này con muốn làm gì? Để làm gì?','I want to …',3,['What do you want to do?','Where do you want to go?','Why? (to see, to play, to buy …)']],use:'\\bto (go|see|play|buy|feed|water|plant|eat|be|make|have|watch|learn|visit|take|help|swim|read|draw|ride|find|get|do|catch|look|sleep|meet|walk|run|write)\\b',
 say:['What do you want to eat tonight?','Why do we go to the market? (To buy …)'],q:`
C|I want ___ the ducks.|to feed|feed,feeding
C|She went to the shop ___ some bread.|to buy|for buy,buying to
C|He is learning ___ the guitar.|to play|play,plays
C|Mum asked us ___ quiet.|to be|be,being
C|We need ___ some water for the plants.|to get|get,getting to
C|It started ___, so we ran home.|to rain|rain,rains
C|They stopped at the pond ___ at the fish.|to look|for look,look
C|Do you want ___ with me?|to come|come,coming
O|I want to be a gardener.|Con muốn làm người làm vườn.
O|We went to the park to see the swans.|Mình đi công viên để xem thiên nga.
O|She forgot to close the window.|Bạn ấy quên đóng cửa sổ.
O|Dad told me to go to bed.|Ba bảo con đi ngủ.
F|I want go home.|I want to go home.
F|He went out for buy a hat.|He went out to buy a hat.
F|She wants to plays with us.|She wants to play with us.
F|We need water the garden.|We need to water the garden.
F|They want to saw the film.|They want to see the film.
F|Mum asked me help her.|Mum asked me to help her.
T|Nối bằng to (để)|I went to the kitchen. I made a sandwich.|I went to the kitchen to make a sandwich.
T|Nối bằng to (để)|She opened the window. She looked at the bird.|She opened the window to look at the bird.
T|Viết câu với want|My brother / want / ride / a horse|My brother wants to ride a horse.
T|Viết câu với want|I / want / catch / a fish|I want to catch a fish.
T|Đổi thành câu hỏi|You want to play chess.|Do you want to play chess?
T|Đổi thành câu phủ định|She wants to go home.|She doesn't want to go home.`},
{id:'rel',ch:3,name:'who, which, where, when',f:'người: {b:who} · con vật, đồ vật: {b:which / that} · nơi chốn: {b:where} · lúc: {b:when}',
 ex:[['This is the girl {b:who} {v:feeds} the ducks.','Đây là bạn gái cho vịt ăn.'],['This is the bird {b:which} {v:sings} every morning.','Đây là con chim hót mỗi sáng.'],['That is the pond {b:where} {s:the swans} {v:live}.','Kia là cái ao nơi thiên nga sống.']],
 ask:['Nói về một nơi thì dùng từ nào?',['where','who','which']],
 rule:'who cho người, which hoặc that cho vật và con vật, where cho nơi chốn. when nối hai việc: I was happy when I saw it.',h:'Từ đứng trước chỗ trống là người, vật hay nơi chốn?',ok:'Con nối câu bằng đúng từ rồi!',
 w:['Đố ba mẹ: tả một người, một con vật và một nơi mà không nói tên.','This is a person who …',3,['a person who …','an animal which …','a place where …']],use:'\\b(who|which|that|where|when)\\b',
 say:['Con đố ba mẹ: It\'s an animal which …','What do you do when it rains?'],q:`
C|A doctor is a person ___ helps sick people.|who|which,where
C|This is the shop ___ we buy bread.|where|which,who
C|A ladybird is an insect ___ can fly.|which|who,where
C|I was happy ___ I saw the swan.|when|which,who
C|She is the teacher ___ teaches us music.|who|where,which
C|That is the park ___ we play on Sundays.|where|who,when
C|The mango ___ I ate was very sweet.|that|who,where
C|The baby cried ___ the dog barked.|when|which,who
O|This is the frog which lives in our pond.|Đây là con ếch sống trong ao nhà mình.
O|The boy who is running is my brother.|Cậu bé đang chạy là em con.
O|That is the tree where the birds sleep.|Kia là cái cây nơi lũ chim ngủ.
O|I drink water when I am thirsty.|Con uống nước khi con khát.
F|The girl which is singing is my friend.|The girl who is singing is my friend.;The girl that is singing is my friend.
F|This is the house who I live.|This is the house where I live.
F|A hen is a bird who can't fly well.|A hen is a bird which can't fly well.;A hen is a bird that can't fly well.
F|I was sad where my fish died.|I was sad when my fish died.
F|He is the man he drives the bus.|He is the man who drives the bus.;He is the man that drives the bus.
F|That's the café which we have lunch.|That's the café where we have lunch.
T|Nối bằng who|This is the boy. He won the race.|This is the boy who won the race.
T|Nối bằng which|I have a cat. It likes fish.|I have a cat which likes fish.
T|Nối bằng where|This is the pond. The ducks swim here.|This is the pond where the ducks swim.
T|Nối bằng when|I was five. I learned to swim.|I learned to swim when I was five.;When I was five I learned to swim.;I was five when I learned to swim.
T|Điền một từ|A farmer is someone ___ grows food.|who;that
T|Điền một từ|A library is a place ___ you can read books.|where`},

{id:'pcont',ch:4,name:'Đang làm thì chuyện khác xen ngang',f:'{s:I} {b:was} {v:sleep}{i:ing} {b:when} {s:the dog} {v:bark}{i:ed}',
 ex:[['{s:I} {b:was} {v:sleep}{i:ing} when the dog {v:bark}{i:ed}.','Con đang ngủ thì con chó sủa.'],['While {s:we} {b:were} {v:walk}{i:ing}, it {v:start}{i:ed} to rain.','Trong lúc mình đang đi bộ thì trời bắt đầu mưa.'],['{s:They} {b:weren\'t} {v:play}{i:ing}. {s:They} {b:were} {v:read}{i:ing}.','Các bạn không chơi. Các bạn đang đọc sách.']],
 ask:['Việc nào kéo dài, dùng was, were + V-ing?',['Việc đang diễn ra lúc đó','Việc xảy ra bất chợt','Cả hai việc']],
 rule:'Việc đang kéo dài thì was, were + V-ing. Việc xen ngang thì quá khứ đơn. while thường đi với việc kéo dài.',h:'Việc nào đang kéo dài, việc nào xen ngang?',ok:'Con phân biệt được việc kéo dài và việc xen ngang!',
 w:['Kể một chuyện bất ngờ ở công viên.','I was walking in the park when …',4,['What were you doing?','What happened suddenly?','What did you do then?']],use:'\\b(was|were) \\w+ing\\b',
 say:['What were you doing when I came home?','What was Dad doing at eight o\'clock last night?'],q:`
C|I was reading when the phone ___.|rang|was ringing,rings
C|While we ___ lunch, a bird flew into the kitchen.|were having|had have,have
C|She ___ when I called her.|was cooking|was cook,cooking
C|The ducks were swimming when it ___ to rain.|started|was starting,start
C|What ___ you doing at six o'clock?|were|was,did
C|He fell while he ___ his bike.|was riding|rode was,riding
C|They weren't sleeping. They ___ TV.|were watching|was watching,watched were
C|When Mum came in, we ___ on the bed.|were jumping|was jumping,are jumping
O|I was doing my homework when you called.|Con đang làm bài tập thì bạn gọi.
O|The swans were sleeping when we arrived.|Lúc mình tới thì thiên nga đang ngủ.
O|What were you doing in the garden?|Con đã đang làm gì ngoài vườn vậy?
O|She was singing while she was cooking.|Mẹ vừa nấu ăn vừa hát.
F|I was sleep when the dog barked.|I was sleeping when the dog barked.
F|While I playing football, it started to rain.|While I was playing football, it started to rain.
F|They was fishing when they saw the turtle.|They were fishing when they saw the turtle.
F|She was hanging the laundry when it was rain.|She was hanging the laundry when it rained.
F|What was you doing last night?|What were you doing last night?
F|We were ate dinner when Grandpa came.|We were eating dinner when Grandpa came.
T|Nối bằng when|I was sleeping. The cat jumped on me.|I was sleeping when the cat jumped on me.
T|Nối bằng while|She was cooking. She was singing.|She was singing while she was cooking.;She was cooking while she was singing.
T|Đổi thành câu hỏi|They were playing chess.|Were they playing chess?
T|Đổi thành câu phủ định|He was listening.|He wasn't listening.
T|Viết câu "lúc đó đang làm"|We / plant / flowers / at nine|We were planting flowers at nine.
T|Viết câu "lúc đó đang làm"|I / not / sleep / at ten|I wasn't sleeping at ten.`},
{id:'perf',ch:4,name:'Hiện tại hoàn thành: have, has + V3',f:'{s:I} {b:have} {b:never} {v:seen} an owl · {s:She} {b:has} {b:just} {v:finished}',
 ex:[['{b:Have} {s:you} ever {v:seen} an owl?','Con đã bao giờ thấy cú mèo chưa?'],['{s:She} {b:has} already {v:eaten} lunch.','Bạn ấy đã ăn trưa rồi.'],['{s:We} {b:haven\'t} {v:finished} yet.','Mình chưa làm xong.']],
 ask:['Câu nào hỏi về trải nghiệm từ trước tới giờ?',['Have you ever seen an owl?','She has already eaten lunch.','We haven\'t finished yet.']],
 rule:'have, has + động từ dạng thứ ba: seen, eaten, been, done. ever để hỏi, never là chưa bao giờ, just là vừa mới, already là đã rồi, yet là chưa.',h:'Sau have, has phải là dạng thứ ba của động từ, ví dụ see, saw, seen.',ok:'Con nhớ đúng have, has và dạng thứ ba!',
 w:['Kể những điều con đã từng và chưa từng làm.','I have … I have never …',4,['Have you ever flown a kite?','What animals have you seen?','What have you never eaten?']],use:'\\b(have|has|haven\'t|hasn\'t|\'ve|never)( (never|just|already|ever|not))? \\w+\\b',
 say:['Have you ever touched a snail?','Have you done your homework yet?'],q:`
C|Have you ever ___ a horse?|ridden|rode,ride
C|She ___ just finished her homework.|has|have,is
C|I have never ___ snow.|seen|saw,see
C|They haven't arrived ___.|yet|already,just
C|We have ___ eaten. We're not hungry.|already|yet,ever
C|He has ___ a letter to his friend.|written|wrote,write
C|Have you ___ been to Da Lat?|ever|yet,just
C|The bird has ___ away.|flown|flew,fly
O|I have never touched a gecko.|Con chưa bao giờ chạm vào tắc kè.
O|Have you done your homework yet?|Con làm bài tập xong chưa?
O|The hen has just laid an egg.|Con gà mái vừa đẻ một quả trứng.
O|She has already watered the plants.|Bạn ấy đã tưới cây rồi.
F|I have saw this film.|I have seen this film.
F|She have lost her keys.|She has lost her keys.
F|Have you ever ate rambutans?|Have you ever eaten rambutans?
F|He has go home.|He has gone home.
F|They have finished not yet.|They haven't finished yet.;They have not finished yet.
F|Did you ever been to London?|Have you ever been to London?
T|Viết dạng thứ ba|do, did, …|done
T|Viết dạng thứ ba|take, took, …|taken
T|Viết dạng thứ ba|go, went, …|gone
T|Đổi thành câu hỏi|You have seen a swan.|Have you seen a swan?
T|Đổi thành câu phủ định, dùng yet|I have finished.|I haven't finished yet.
T|Viết câu với just|She / just / buy / a book|She has just bought a book.`},
{id:'fut',ch:4,name:'Tương lai: be going to và will',f:'dự định: {s:I} {b:am going to} {v:plant} a tree · hứa, đoán: {s:I} {b:will} {v:help} you',
 ex:[['{s:I} {b:am going to} {v:plant} a mango tree.','Con định trồng một cây xoài.'],['Look at the clouds! {s:It} {b:is going to} {v:rain}.','Nhìn mây kìa! Trời sắp mưa.'],['Don\'t worry. {s:I} {b:will} {v:help} you.','Đừng lo. Con sẽ giúp.']],
 ask:['Kế hoạch đã nghĩ từ trước thì dùng gì?',['be going to','will','be + V-ing hôm qua']],
 rule:'be going to cho dự định và việc sắp xảy ra thấy rõ. will cho lời hứa, quyết định ngay lúc nói, và dự đoán. Sau cả hai là động từ nguyên mẫu.',h:'Trước going to có am, is, are chưa? Động từ phía sau có nguyên mẫu không?',ok:'Con nói về tương lai rất rõ!',
 w:['Kế hoạch Tết hoặc nghỉ hè của con là gì?','I am going to …',4,['What are you going to do?','Who are you going to visit?','What will the weather be like?']],use:'\\b(am|is|are|\'m|\'s|\'re) going to \\w+|\\b(will|won\'t|\'ll) \\w+',
 say:['What are you going to do this weekend?','What will you be when you grow up?'],q:`
C|I ___ going to visit my grandma tomorrow.|am|will,do
C|She is going to ___ a cake.|make|makes,making
C|Look! That boy ___ fall!|is going to|will going to,going to
C|I think it ___ be sunny tomorrow.|will|is,going to
C|Don't worry. I ___ tell anyone. (hứa là không)|won't|don't going to,will
C|What ___ you going to wear?|are|will,do
C|We will ___ you at the station.|meet|meets,meeting
C|They ___ going to swim today. It's too cold.|aren't|won't,don't
O|We are going to feed the fish.|Mình định cho cá ăn.
O|I will always remember this day.|Con sẽ luôn nhớ ngày hôm nay.
O|What are you going to plant this year?|Năm nay con định trồng gì?
O|The eggs are going to hatch soon.|Mấy quả trứng sắp nở rồi.
F|I going to play football.|I am going to play football.
F|She is going to buys a hat.|She is going to buy a hat.
F|He will goes to school tomorrow.|He will go to school tomorrow.
F|They will to come later.|They will come later.
F|Are you go to visit the zoo?|Are you going to visit the zoo?
F|It wills be hot tomorrow.|It will be hot tomorrow.
T|Đổi thành câu hỏi|They are going to dance.|Are they going to dance?
T|Đổi thành câu hỏi|She will come tomorrow.|Will she come tomorrow?
T|Đổi thành câu phủ định|I will forget you.|I won't forget you.
T|Viết câu với be going to|We / plant / some flowers|We are going to plant some flowers.
T|Viết câu với be going to|My dad / cook / dinner / tonight|My dad is going to cook dinner tonight.
T|Viết câu với will|I / help / you / tomorrow|I will help you tomorrow.`},
{id:'modal',ch:4,name:'might, may, should, could, shall',f:'có thể: {b:might, may} · nên: {b:should} · mình … nhé: {b:Shall we} {v:go}?',
 ex:[['{s:It} {b:might} {v:rain} this afternoon.','Chiều nay có thể trời mưa.'],['{s:You} {b:should} {v:wear} a hat.','Con nên đội nón.'],['{b:Shall} {s:we} {v:go} to the park?','Mình đi công viên nhé?']],
 ask:['Từ nào dùng để khuyên?',['should','might','shall']],
 rule:'might, may là có thể, chưa chắc. should là nên. Shall we … để rủ. Sau tất cả các từ này động từ giữ nguyên, không có to.',h:'Câu này đang khuyên, đoán hay rủ? Động từ phía sau có giữ nguyên không?',ok:'Con chọn từ rất hợp ý câu!',
 w:['Bạn con bị cảm. Con khuyên và rủ bạn làm gì?','You should …',4,['What should your friend do?','What shouldn\'t your friend do?','What might happen?']],use:'\\b(might|may|should|shouldn\'t|could|shall)\\b',
 say:['It\'s hot today. What should we wear?','Con rủ ba mẹ một việc bắt đầu bằng Shall we …'],q:`
C|You look tired. You ___ go to bed.|should|shall we,might to
C|Take an umbrella. It ___ rain.|might|should to,shall
C|___ we play chess?|Shall|Do,May to
C|You ___ eat so much candy. (không nên)|shouldn't|don't should,might
C|I'm not sure. She ___ be at home.|may|shall,should to
C|He should ___ to the doctor.|go|goes,to go
C|We ___ go to the beach or to the zoo.|could|shall to,could to
C|___ I open the window for you?|Shall|Do shall,Am
O|You should drink more water.|Con nên uống nhiều nước hơn.
O|We might see a swan today.|Hôm nay mình có thể thấy thiên nga.
O|Shall we have a picnic?|Mình đi dã ngoại nhé?
O|You shouldn't wake the baby.|Con không nên đánh thức em bé.
F|You should to wear a coat.|You should wear a coat.
F|It might rains tomorrow.|It might rain tomorrow.
F|He should goes home now.|He should go home now.
F|Shall we to go now?|Shall we go now?
F|She may is hungry.|She may be hungry.
F|You don't should shout.|You shouldn't shout.;You should not shout.
T|Viết lời khuyên với should|You / see / a dentist|You should see a dentist.
T|Viết lời khuyên với shouldn't|He / play / near the road|He shouldn't play near the road.
T|Rủ bạn với Shall we|feed the ducks|Shall we feed the ducks?
T|Viết lại với might|Maybe it will snow.|It might snow.
T|Viết lại với might|Maybe they will be late.|They might be late.
T|Đổi thành câu hỏi|We should wait here.|Should we wait here?`},
{id:'ifcl',ch:4,name:'if, before, after, so, because',f:'{b:If} {s:plants} {b:don\'t} {v:get} water, {s:they} {v:die} · vì: {b:because} · nên: {b:so}',
 ex:[['{b:If} {s:plants} {b:don\'t} {v:get} water, they {v:die}.','Nếu cây không có nước, chúng sẽ chết.'],['I was thirsty, {b:so} I {v:drank} some water.','Con khát nên con uống nước.'],['Wash your hands {b:before} {s:you} {v:eat}.','Rửa tay trước khi ăn.']],
 ask:['Từ nào nói lý do?',['because','so','before']],
 rule:'because đứng trước lý do, so đứng trước kết quả. Tiếng Anh không dùng cả because và so trong một câu. Điều luôn đúng: If + hiện tại, hiện tại.',h:'Phần sau chỗ trống là lý do, kết quả hay thời gian?',ok:'Con nối ý bằng đúng từ!',
 w:['Kể một ngày của con, dùng because, so, before hoặc after.','I was hungry, so …',4,['What did you do first?','Why?','What did you do after that?']],use:'\\b(if|before|after|so|because)\\b',
 say:['What do you do before you go to bed?','Why do we water plants? (Because …)'],q:`
C|I stayed at home ___ it was raining.|because|so,before
C|She was tired, ___ she went to bed.|so|because,if
C|Brush your teeth ___ you go to bed.|before|so,because
C|___ you mix blue and yellow, you get green.|If|Before,So
C|We had ice cream ___ we finished lunch.|after|if,so
C|If you heat ice, it ___.|melts|melted,melting
C|He ran fast ___ he was late.|because|so,after
C|The grass was wet, ___ we didn't sit down.|so|because,if
O|I like swans because they are beautiful.|Con thích thiên nga vì chúng đẹp.
O|If it rains, the frogs sing.|Nếu trời mưa thì ếch kêu.
O|We washed our hands before we ate.|Mình rửa tay trước khi ăn.
O|The shop was closed, so we went home.|Tiệm đóng cửa nên mình về nhà.
F|Because I was hungry, so I ate a mango.|Because I was hungry, I ate a mango.;I was hungry, so I ate a mango.
F|If plants don't get sun, they dies.|If plants don't get sun, they die.
F|I was sad so I lost my toy.|I was sad because I lost my toy.
F|He put on his shoes after he went out.|He put on his shoes before he went out.
F|If you are be tired, go to bed.|If you are tired, go to bed.
F|She was ill, because she stayed in bed.|She was ill, so she stayed in bed.
T|Nối bằng because|I took my umbrella. It was raining.|I took my umbrella because it was raining.
T|Nối bằng so|I was cold. I closed the window.|I was cold, so I closed the window.
T|Nối bằng before|I do my homework. I play.|I do my homework before I play.;Before I play I do my homework.
T|Nối bằng after|We went home. The film finished.|We went home after the film finished.;After the film finished we went home.
T|Điền một từ|___ you drop an egg, it breaks.|If;When
T|Điền một từ|The ducks were hungry, ___ we gave them some food.|so`},
{id:'tag',ch:4,name:'Câu hỏi đuôi: … phải không?',f:'{s:It} {b:is} a frog, {b:isn\'t it}? · {s:You} {b:can\'t} swim, {b:can you}?',
 ex:[['It {b:is} a frog, {b:isn\'t} it?','Đó là con ếch, phải không?'],['You {b:like} mangoes, {b:don\'t} you?','Bạn thích xoài, phải không?'],['She {b:can\'t} swim, {b:can} she?','Bạn ấy không biết bơi, phải không?']],
 ask:['Phần đầu khẳng định thì phần đuôi thế nào?',['Phủ định','Khẳng định','Không cần đuôi']],
 rule:'Đầu khẳng định thì đuôi phủ định, và ngược lại. Lấy lại đúng trợ động từ của câu: is, can, have. Không có thì mượn do, does, did.',h:'Phần đầu khẳng định hay phủ định? Trợ động từ của câu là gì?',ok:'Con gắn đuôi rất khéo!',
 w:['Viết các câu hỏi đuôi để hỏi ba mẹ về chính ba mẹ.','You like …, don\'t you?',3,['You are …, aren\'t you?','You can …, can\'t you?','You don\'t …, do you?']],use:'(n\'t (i|you|he|she|it|we|they)|(are|is|do|does|did|can|have|has|was|were|will) (you|he|she|it|we|they))\\?',
 say:['Ba mẹ nói: You like rambutans … con thêm đuôi.','Ba mẹ nói: It isn\'t raining … con thêm đuôi.'],q:`
C|It's a ladybird, ___?|isn't it|is it,doesn't it
C|You like swimming, ___?|don't you|aren't you,do you
C|She can't drive, ___?|can she|can't she,does she
C|They were late, ___?|weren't they|were they,didn't they
C|He plays the guitar, ___?|doesn't he|isn't he,don't he
C|You aren't tired, ___?|are you|aren't you,do you
C|We went to the zoo, ___?|didn't we|weren't we,don't we
C|The swans are beautiful, ___?|aren't they|isn't it,are they
O|You are my best friend, aren't you?|Bạn là bạn thân nhất của mình, phải không?
O|He can speak English, can't he?|Bạn ấy nói được tiếng Anh, phải không?
O|It isn't cold today, is it?|Hôm nay không lạnh, phải không?
F|It's hot, doesn't it?|It's hot, isn't it?
F|You like dogs, aren't you?|You like dogs, don't you?
F|She can swim, can she?|She can swim, can't she?
F|They live here, don't it?|They live here, don't they?
F|He isn't ill, isn't he?|He isn't ill, is he?
F|You saw the film, don't you?|You saw the film, didn't you?
T|Viết phần đuôi|The snail is slow, …|isn't it
T|Viết phần đuôi|You have got a bike, …|haven't you
T|Viết phần đuôi|She doesn't eat fish, …|does she
T|Viết phần đuôi|They will come, …|won't they
T|Viết phần đuôi|He was here, …|wasn't he
T|Viết phần đuôi|You can't see it, …|can you`},
{id:'look',ch:4,name:'look like, make + tính từ, made of',f:'{v:look / smell / taste} {b:like} + vật · {v:look} + tính từ · {v:make} me {i:happy} · {b:made of} wood',
 ex:[['That cloud {v:looks} {b:like} a swan.','Đám mây kia giống con thiên nga.'],['The soup {v:smells} good.','Món súp có mùi thơm.'],['The bridge {b:is made of} wood.','Cây cầu làm bằng gỗ.']],
 ask:['Khi nào cần like?',['Khi theo sau là một vật','Khi theo sau là tính từ','Luôn luôn cần']],
 rule:'look like + danh từ: giống như cái gì. look + tính từ: trông thế nào. make someone happy: làm ai vui. made of: làm bằng.',h:'Sau chỗ trống là một vật hay một tính từ?',ok:'Con tả bằng các giác quan rất hay!',
 w:['Tả một đám mây, một món ăn và một món đồ con thích.','That cloud looks like …',4,['What does it look like?','What does it taste like?','What is it made of?','How does it make you feel?']],use:'\\b(look|looks|smell|smells|taste|tastes|sound|sounds|feel|feels|made of|make|makes|made)\\b',
 say:['What does that cloud look like?','What makes you happy?'],q:`
C|That cloud ___ a duck.|looks like|looks,is look
C|This mango ___ sweet.|tastes|tastes like,is taste
C|The table is ___ wood.|made of|make of,made
C|The film made me ___.|sad|sadly,to sad
C|What does it smell ___?|like|of like,as
C|You ___ tired today.|look|look like,are look
C|The baby bird felt ___.|soft|softly,like soft
C|My brother looks ___ my father.|like|as if,likes
O|This flower smells like honey.|Bông hoa này có mùi như mật ong.
O|Rainy days make me sleepy.|Ngày mưa làm con buồn ngủ.
O|What does a rambutan look like?|Quả chôm chôm trông như thế nào?
O|The nest is made of grass.|Cái tổ làm bằng cỏ.
F|She looks like happy.|She looks happy.
F|The house is made by wood.|The house is made of wood.
F|It smells like good.|It smells good.
F|The snail looks a stone.|The snail looks like a stone.
F|The story made me laughed.|The story made me laugh.
F|What does it looks like?|What does it look like?
T|Viết câu với look like|That tree / a big umbrella|That tree looks like a big umbrella.
T|Viết câu với made of|My bag / paper|My bag is made of paper.
T|Viết câu với make|This song / me / happy|This song makes me happy.
T|Điền một từ|That sounds ___ a great idea!|like
T|Điền một từ|The window is made ___ glass.|of
T|Đổi thành câu hỏi với What|It tastes like chicken.|What does it taste like?`}
);

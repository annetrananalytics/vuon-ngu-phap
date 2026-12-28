/* Bốn chủ điểm về hệ thống, cách viết giống data.js. Cuối file là thứ tự học của cả lộ trình. */
TOPICS.push(
{id:'pron',ch:1,name:'Các ngôi: I, you, he, she, it, we, they',f:'người nói: {s:I, We} · người nghe: {s:You} · được nhắc tới: {s:He, She, It} (một), {s:They} (nhiều)',
 ex:[['{s:My mother} is kind. {s:She} is a nurse.','Mẹ con hiền. Mẹ là y tá. (My mother là She)'],['{s:The ducks} are hungry. {s:They} are in the pond.','Mấy con vịt đói. Chúng ở trong ao. (The ducks là They)'],['{s:Lan and I} are friends. {s:We} like animals.','Lan và con là bạn. Tụi con thích thú vật. (Lan and I là We)']],
 ask:['Ngôi thứ ba số ít (nhóm S) gồm những từ nào?',['he, she, it','we, you, they','I, you, we']],
 rule:'Con đổi chủ ngữ về một trong bảy từ: có mình là I, We; có người nghe là You; một người nam là He, một người nữ là She, một con vật hay đồ vật là It; nhiều là They.',h:'Con hỏi: có mình trong đó không? Một hay nhiều? Nam, nữ hay con vật?',ok:'Con đổi đúng ngôi rồi!',
 w:['Giới thiệu một người trong nhà và một con vật con thích.','This is my … He … / She …',2,['Who is he or she?','What animal do you like? It is …','What do you two like? We …']],use:'\\b(he|she|it|we|they)\\b',
 say:['Ba mẹ nói "Lan and I", "my father", "the cats", con đổi thành một từ.','Who is your best friend? Is he or she tall?'],q:`
C|My mother is kind. ___ is a nurse.|She|He,It
C|Sonny and I like animals. ___ have a garden.|We|They,I
C|The ducks are hungry. ___ are in the pond.|They|It,We
C|My father is tall. ___ is a doctor.|He|She,They
C|This is my {pet}. ___ is very cute.|It|They,We
C|My brother and my sister are at home. ___ are playing.|They|We,He
C|Lan, ___ are my best friend!|you|she,I
C|Look at the flowers! ___ are red.|They|It,She
O|We are good friends.|Tụi con là bạn tốt.
O|She has a white rabbit.|Cô ấy có một con thỏ trắng.
O|They are my grandparents.|Họ là ông bà của con.
O|It is under the chair.|Nó ở dưới cái ghế.
O|He is a good swimmer.|Anh ấy bơi giỏi.
F|My mother is at home. He is cooking.|My mother is at home. She is cooking.
F|The cats are small. It are cute.|The cats are small. They are cute.
F|My father is a cook. She likes fish.|My father is a cook. He likes fish.
F|The flowers are red. It are beautiful.|The flowers are red. They are beautiful.
F|This is my book. He is new.|This is my book. It is new.
F|Lan and I are friends. They like our garden.|Lan and I are friends. We like our garden.
T|Viết lại, thay My father bằng một từ|My father is tall.|He is tall.
T|Viết lại, thay The dogs bằng một từ|The dogs are noisy.|They are noisy.
T|Viết lại, thay My sister and I bằng một từ|My sister and I are hungry.|We are hungry.
T|Viết lại, thay My grandmother bằng một từ|My grandmother is at home.|She is at home.
T|Viết lại, thay The turtle bằng một từ|The turtle is slow.|It is slow.
T|Viết lại, thay Tom and Lan bằng một từ|Tom and Lan are at school.|They are at school.`},
{id:'poss',ch:1,name:'my, his, her và me, him, her',f:'{s:I} {b:my} me · {s:You} {b:your} you · {s:He} {b:his} him · {s:She} {b:her} her · {s:It} {b:its} it · {s:We} {b:our} us · {s:They} {b:their} them',
 ex:[['{s:Nam} loves {b:his} dog.','Nam yêu con chó của bạn ấy. (Nam là He, nên his)'],['{s:My mother} waters {b:her} plants.','Mẹ tưới cây của mẹ. (mother là She, nên her)'],['{s:She} helps me and {s:I} help her.','Cô ấy giúp con và con giúp cô ấy.']],
 ask:['Chọn his hay her là nhìn vào đâu?',['Người chủ là nam hay nữ','Món đồ to hay nhỏ','Có một hay nhiều món đồ']],
 rule:'Của ai thì dùng my, your, his, her, its, our, their, đứng trước đồ vật. Người nhận việc đứng sau động từ thì đổi thành me, you, him, her, it, us, them.',h:'Con hỏi: chỗ trống là người làm, của ai, hay đứng sau động từ?',ok:'Con chọn đúng từ cho từng người rồi!',
 w:['Kể về con vật hoặc món đồ của mọi người trong nhà.','My brother has … His …',2,['What has your mother got? Her …','What has your father got? His …','Who helps you?']],use:'\\b(my|your|his|her|its|our|their|me|him|us|them)\\b',
 say:['Ba mẹ chỉ một món đồ trong nhà, con nói đó là của ai: It is his …','Who helps you with your homework?'],q:`
C|Nam has a dog. ___ dog is brown.|His|Her,Their
C|Lan has a rabbit. ___ rabbit is white.|Her|His,Its
C|We love ___ garden.|our|us,we
C|The cat is washing ___ tail.|its|it's,it
C|I am hungry. Please give ___ an apple.|me|I,my
C|Where is Dad? I can't see ___.|him|he,his
C|I love these ducks. I feed ___ every day.|them|they,their
C|Mum is busy. Let's help ___.|her|she,his
O|His dog is very friendly.|Con chó của anh ấy rất thân thiện.
O|My mother loves her garden.|Mẹ con yêu khu vườn của mẹ.
O|Can you help me?|Bạn giúp mình được không?
O|We can see them.|Tụi con nhìn thấy họ.
O|Their house is very big.|Nhà của họ rất to.
F|My sister loves his cat. (con mèo của chị ấy)|My sister loves her cat.
F|They love they garden.|They love their garden.
F|I like she.|I like her.
F|Me like mangoes.|I like mangoes.
F|This is Tom. He bike is new.|This is Tom. His bike is new.
F|My father is calling I.|My father is calling me.
T|Điền một từ|Tom has a bird. ___ bird can sing.|His
T|Điền một từ|I have a sister. ___ name is Lan.|Her
T|Viết lại, thay Tom bằng một từ|I know Tom.|I know him.
T|Viết lại, thay my grandparents bằng một từ|I love my grandparents.|I love them.
T|Viết lại, thay the plants bằng một từ|She waters the plants.|She waters them.
T|Điền một từ|We have a dog. This is ___ dog.|our`},
{id:'tmap',ch:2,name:'Ghép bản đồ: bốn thì đã học',f:'every day: {s:She} {v:play}{i:s} · now: {s:She} {b:is} {v:play}{i:ing} · yesterday: {s:She} {v:play}{i:ed} · at six yesterday: {s:She} {b:was} {v:play}{i:ing}',
 ex:[['{s:She} {v:water}{i:s} the plants every day.','Mỗi ngày cô ấy tưới cây.'],['{s:She} {v:water}{i:ed} the plants yesterday.','Hôm qua cô ấy đã tưới cây.'],['{s:She} {b:was} {v:water}{i:ing} the plants at six yesterday.','Lúc sáu giờ hôm qua cô ấy đang tưới cây.']],
 ask:['Việc đầu tiên khi chia động từ là gì?',['Tìm từ báo hiệu thời gian','Thêm -ing','Thêm am, is, are']],
 rule:'Con hỏi ba câu: Khi nào? Chọn thì. Ai? Chọn dạng theo ngôi. Động từ nào? Có quy tắc hay đổi hẳn.',h:'Con tìm từ báo hiệu thời gian trước: every day, now hay yesterday?',ok:'Con chọn đúng thì và đúng ngôi rồi!',
 w:['Kể về một người trong nhà: mỗi ngày làm gì, bây giờ đang làm gì, hôm qua đã làm gì.','Every day my mother … Now she … Yesterday she …',3,['What does she do every day?','What is she doing now?','What did she do yesterday?']],use:'\\b(am|is|are) \\w+ing\\b|\\b(\\w+ed|got|went|made|ate|had|did|saw|bought|took|gave|came)\\b',
 say:['Ba mẹ nói every day, now hoặc yesterday, con đặt câu với eat.','What did you do yesterday? What are you doing now?'],q:`
C|She ___ the plants every day.|waters|water,is water
C|Look! She ___ the plants.|is watering|waters,watered
C|She ___ the plants yesterday.|watered|waters,is watering
C|They ___ football last Sunday.|played|play,are playing
C|Listen! The birds ___.|are singing|sing,sang
C|We always ___ up early.|get|gets,are get
C|I ___ a swan in the park last week.|saw|see,was see
C|At seven last night, we ___ dinner.|were having|are having,have
O|We went to the park last Sunday.|Chủ nhật trước tụi con đã đi công viên.
O|She doesn't drink coffee.|Cô ấy không uống cà phê.
O|Did they feed the ducks?|Họ có cho vịt ăn không? (chuyện đã qua)
O|Are you doing your homework?|Bạn đang làm bài tập à?
O|He was sleeping at nine o'clock.|Lúc chín giờ anh ấy đang ngủ.
F|She is water the plants every day.|She waters the plants every day.
F|He play football yesterday.|He played football yesterday.
F|Look! The cat climbs the tree.|Look! The cat is climbing the tree.
F|They goes to school every day.|They go to school every day.
F|I was see a frog yesterday.|I saw a frog yesterday.
F|Does he played football?|Does he play football?;Did he play football?
T|Đổi sang yesterday|She washes the dishes every day.|She washed the dishes yesterday.;Yesterday she washed the dishes.;She washed the dishes.
T|Đổi sang now|He feeds the cat every day.|He is feeding the cat now.;Now he is feeding the cat.;He is feeding the cat.
T|Đổi sang every day|We are playing football now.|We play football every day.;Every day we play football.;We play football.
T|Đổi thành câu hỏi|She went to school.|Did she go to school?
T|Đổi thành câu hỏi|She goes to school.|Does she go to school?
T|Đổi thành câu hỏi|She is going to school.|Is she going to school?
T|Đổi thành câu phủ định|He ate the cake.|He didn't eat the cake.`},
{id:'tmap2',ch:4,name:'Ghép bản đồ: tất cả các thì',f:'{b:do, does, did, can, will} + {v:play} · {b:am, is, are, was, were} + {v:play}{i:ing} · {b:have, has} + {v:play}{i:ed} / {v:gone}',
 ex:[['{s:She} {b:has} already {v:finish}{i:ed} her homework.','Cô ấy đã làm xong bài tập rồi. (không nói lúc nào)'],['{s:She} {v:finish}{i:ed} it an hour ago.','Cô ấy làm xong cách đây một tiếng. (nói rõ lúc nào)'],['{s:She} {b:is going to} {v:watch} a film.','Cô ấy định xem phim.']],
 ask:['Sau have, has là dạng nào?',['Dạng thứ ba (V3)','Nguyên mẫu','Thêm -ing']],
 rule:'Khi nào? Tìm từ báo hiệu để chọn thì. Ai? Chia trợ động từ theo ngôi. Sau trợ động từ là gì? Nguyên mẫu, -ing hay V3.',h:'Con nhìn từ báo hiệu, rồi nhìn từ đứng ngay trước chỗ trống.',ok:'Con đọc bản đồ các thì rất giỏi!',
 w:['Kể về một bạn: đã từng làm gì, hôm qua làm gì, ngày mai định làm gì.','My friend has … Yesterday … Tomorrow …',4,['What has he or she seen or done?','What did you do together last week?','What are you going to do tomorrow?']],use:'\\b(have|has|\'ve) \\w+\\b|\\bgoing to \\w+|\\bwill \\w+',
 say:['Have you ever ridden a horse? When?','What did you do yesterday, and what are you going to do tomorrow?'],q:`
C|She has already ___ her homework.|finished|finish,finishing
C|Look at those clouds! It ___ rain.|is going to|was going,has
C|I ___ an owl before.|have never seen|never see,am never seeing
C|Tomorrow we ___ our grandparents.|are going to visit|visited,have visited
C|He ___ when the phone rang.|was sleeping|is sleeping,has slept
C|We ___ the new park last Sunday.|visited|have visited,visit
C|She usually ___ her bike to school.|rides|ride,is riding
C|Don't worry. I ___ you with your bag.|will help|helped,am help
O|Have you ever ridden a horse?|Bạn đã bao giờ cưỡi ngựa chưa?
O|They are going to plant a tree.|Họ định trồng một cái cây.
O|I was cooking when you called.|Mẹ đang nấu ăn thì con gọi.
O|She has just watered the flowers.|Cô ấy vừa mới tưới hoa.
O|He will help us tomorrow.|Ngày mai anh ấy sẽ giúp tụi con.
F|I have saw a swan.|I have seen a swan.
F|She will goes home.|She will go home.
F|He has went to school.|He has gone to school.
F|We going to buy a mango tree.|We are going to buy a mango tree.
F|I have seen him yesterday.|I saw him yesterday.
F|They were play when it rained.|They were playing when it rained.
T|Dùng have, has và just|She / finish / her homework|She has just finished her homework.
T|Dùng be going to|I / plant / a tree|I am going to plant a tree.
T|Dùng will|He / help / you|He will help you.
T|Đổi thành câu hỏi|They have eaten lunch.|Have they eaten lunch?
T|Đổi thành câu hỏi|He will come tomorrow.|Will he come tomorrow?
T|Đổi thành câu phủ định|She has finished her homework.|She hasn't finished her homework.
T|Viết dạng thứ ba|write, wrote, …|written`});
/* Thứ tự học: ai trong câu, be, danh từ, rồi tới động từ và các thì */
{const o='pron be plural this poss have there can simple ask now mix like ped pirr pdid was tmap comp must adv toinf rel pcont perf fut modal ifcl tag look tmap2 r1 r2 r3 r4 r5 r6 r7'.split(' ');TOPICS.sort((a,b)=>o.indexOf(a.id)-o.indexOf(b.id))}

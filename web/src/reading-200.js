const readings = [
  {title:"The Missing Key", zh:"不見的鑰匙", rows:[
    ["Before school, I cannot find the ___ that opens our front door.","key","鑰匙","上學前，我找不到開家門的鑰匙。"],
    ["I check the ___ of my jeans first.","pocket","口袋","我先翻了翻牛仔褲的口袋。"],
    ["My school ___ holds only books and a pencil case.","bag","書包","我的書包裡只有書和鉛筆盒。"],
    ["I pull open the top ___ of my desk.","drawer","抽屜","我拉開書桌最上層的抽屜。"],
    ["Inside, I find an old ___ of our family at the beach.","photo","照片","裡面有一張我們全家在海邊拍的舊照片。"],
    ["My little ___ hears me and comes to help.","sister","妹妹","妹妹聽見我的聲音，過來幫忙。"],
    ["She asks me to ___ what I did after dinner.","remember","回想","她要我回想晚餐後做了什麼。"],
    ["I sat on the ___ to watch a show.","sofa","沙發","我當時坐在沙發上看節目。"],
    ["She looks ___ the seat and sees something shiny.","under","在⋯下面","她往座位下方看，看到一個亮亮的東西。"],
    ["It is exactly what I need to open the ___!","door","門","那正是我開門要用的東西！"]
  ]},
  {title:"Breakfast for Two", zh:"兩人份的早餐", rows:[
    ["On Sunday I make ___ while Dad is still asleep.","breakfast","早餐","週日趁爸爸還在睡，我動手做早餐。"],
    ["I put two slices of ___ in the toaster.","bread","麵包","我把兩片麵包放進烤麵包機。"],
    ["Then I crack an ___ into a pan.","egg","蛋","接著我打了一顆蛋到平底鍋裡。"],
    ["I add a little ___ to give it flavor.","salt","鹽","我加一點鹽調味。"],
    ["I spread ___ on the hot toast so it melts.","butter","奶油","我趁吐司還熱時抹上奶油，讓它融化。"],
    ["Dad likes his ___ black, without milk or sugar.","coffee","咖啡","爸爸喜歡喝不加奶、不加糖的黑咖啡。"],
    ["For myself, I pour a glass of orange ___.","juice","果汁","我給自己倒了一杯柳橙汁。"],
    ["I set a ___ beside his plate so he can eat the egg.","fork","叉子","我在爸爸的盤子旁放一把叉子，讓他吃蛋。"],
    ["Dad comes into the ___ just as the toast pops up.","kitchen","廚房","吐司剛彈起來，爸爸就走進廚房。"],
    ["He takes a bite and says it is ___.","delicious","美味的","他吃了一口，說很好吃。"]
  ]},
  {title:"A Map for Mina", zh:"給米娜的路線圖", rows:[
    ["Mina is new in town and needs a ___ to find her school.","map","地圖","米娜剛搬來，需要一張地圖才能找到學校。"],
    ["I draw a blue ___ with a boat on it.","river","河流","我畫了一條藍色的河，上面有一艘船。"],
    ["A wooden ___ lets people cross without getting wet.","bridge","橋","有一座木橋，大家過河時腳不會弄濕。"],
    ["I mark the ___ where Mina lives and write its name.","street","街道","我標出米娜住的那條街，寫上街名。"],
    ["At the first ___, she needs to turn left.","corner","街角","到了第一個街角，她要向左轉。"],
    ["Then she should go ___ ahead without turning.","straight","筆直地","接著她要一直往前走，不用轉彎。"],
    ["A tall ___ with a bird's nest stands by the school.","tree","樹","學校旁有一棵高高的樹，上面有個鳥巢。"],
    ["The school ___ is made of iron and opens at seven.","gate","大門","學校的大門是鐵做的，七點開門。"],
    ["A red ___ on my map shows where we will meet.","dot","小圓點","我在地圖上畫了個紅點，表示我們碰面的地方。"],
    ["Mina folds the map in ___ so it fits in her hand.","half","一半","米娜把地圖對摺，這樣就能拿在手裡。"]
  ]},
  {title:"A Library Mystery", zh:"圖書館的小謎團", rows:[
    ["At the ___, Leo finds a note inside a book.","library","圖書館","里歐在圖書館的一本書裡發現一張紙條。"],
    ["The note tells him to turn to ___ twelve.","page","頁","紙條要他翻到第十二頁。"],
    ["There he sees a ___ he has never seen before.","word","單字","他在那裡看到一個沒見過的單字。"],
    ["He opens a ___ to look up its meaning.","dictionary","字典","他打開字典查意思。"],
    ["It means a little house for a ___ to lay eggs in.","bird","鳥","那個字指的是讓鳥產卵的小房子。"],
    ["Leo looks out the ___ and sees such a house in a tree.","window","窗戶","里歐往窗外看，看到樹上就有這樣的小房子。"],
    ["Beside the tree, his ___ is waiting with a smile.","teacher","老師","他的老師正微笑著在樹旁等他。"],
    ["She gives him the next ___ on a small card.","question","問題","她遞給他一張小卡，上面寫著下一個問題。"],
    ["Leo writes his ___ on the back of the card.","answer","答案","里歐把答案寫在卡片背面。"],
    ["When he finishes, he can ___ the book and take it home.","borrow","借入","完成後，他就可以把書借回家。"]
  ]},
  {title:"Seeds by the Fence", zh:"籬笆旁的種子", rows:[
    ["Our class starts a ___ beside the school fence.","garden","花園","我們班在學校籬笆旁開闢了一座花園。"],
    ["Each child gets a tiny ___ in a paper cup.","seed","種子","每個孩子都分到一顆裝在紙杯裡的小種子。"],
    ["We use small tools to ___ holes in the ground.","dig","挖","我們用小工具在地上挖洞。"],
    ["We put the seeds in and ___ them with soil.","cover","覆蓋","我們把種子放進洞裡，再蓋上泥土。"],
    ["Soon a ___ leaf opens on the first little plant.","green","綠色的","不久，第一株小苗展開了一片綠葉。"],
    ["Through a clear cup, we see a white ___ growing down.","root","根","透過透明杯，我們看見一條白色的根往下長。"],
    ["Every Friday we measure the ___ of each plant.","height","高度","每到週五，我們都測量每株植物的高度。"],
    ["This week mine is one ___ taller than last week.","centimeter","公分","我的植物這星期比上星期高了一公分。"],
    ["A yellow ___ with wide wings lands nearby.","butterfly","蝴蝶","一隻有著寬大翅膀的黃蝴蝶停在附近。"],
    ["We leave the plants outside to ___ in the sunshine.","grow","生長","我們把植物放在戶外，讓它們在陽光下生長。"]
  ]},
  {title:"Waiting for the Rain to Stop", zh:"等雨停", rows:[
    ["On the way to school, a dark ___ covers the sun.","cloud","雲","上學途中，一片烏雲遮住了太陽。"],
    ["A strong ___ blows my cap off my head.","wind","風","一陣強風吹掉了我的帽子。"],
    ["I feel the first ___ of rain on my nose.","drop","滴","第一滴雨落在我的鼻尖上。"],
    ["I open my ___ and hold it over my head.","umbrella","雨傘","我撐開雨傘，舉在頭頂。"],
    ["My shoes are already ___ from a deep puddle.","wet","濕的","我踩進一個深水坑，鞋子已經濕了。"],
    ["I wait in a shop and use a ___ to wipe my face.","towel","毛巾","我走進一間店等雨停，用毛巾擦臉。"],
    ["The owner lets me ___ my coat on a hook.","hang","懸掛","店主讓我把外套掛在鉤子上。"],
    ["Soon a strip of blue ___ appears above the roofs.","sky","天空","過了一會兒，屋頂上方露出一小片藍天。"],
    ["A bright ___ curves over the houses in many colors.","rainbow","彩虹","一道色彩繽紛的彩虹橫跨在房屋上方。"],
    ["By the time I reach school, my coat is almost ___.","dry","乾的","我到學校時，外套已經快乾了。"]
  ]},
  {title:"The Last Bus", zh:"末班公車", rows:[
    ["After class, I hurry to catch the last ___ home.","bus","公車","放學後，我趕著搭最後一班公車回家。"],
    ["The ___ waits while I climb aboard.","driver","司機","我上車時，司機等了我一下。"],
    ["I take the last empty ___ by the window.","seat","座位","我坐到窗邊最後一個空位上。"],
    ["Beside me sits an old man with a heavy ___.","box","箱子","我旁邊坐著一位老人，手裡抱著沉重的箱子。"],
    ["He asks me to ___ it while he ties his shoe.","hold","扶住","他要我扶住箱子，讓他能綁鞋帶。"],
    ["The bus moves slowly because the ___ is heavy.","traffic","車流","路上車多，公車開得很慢。"],
    ["At a red light, we ___ and wait for green.","stop","停下","遇到紅燈時，我們停下來等綠燈。"],
    ["The man presses a yellow ___ to get off.","button","按鈕","老人按下黃色的按鈕，準備下車。"],
    ["I ___ his box from his seat to the door for him.","carry","搬運","我幫他把箱子從座位搬到車門口。"],
    ["He turns to ___ goodbye as the bus leaves.","wave","揮手","公車開走時，他轉身揮手道別。"]
  ]},
  {title:"A Cake for Grandpa", zh:"給爺爺的蛋糕", rows:[
    ["Today is Grandpa's ___, and he is turning seventy.","birthday","生日","今天是爺爺的生日，他要滿七十歲了。"],
    ["We plan to ___ something special in the oven.","bake","烘烤","我們打算用烤箱烤一份特別的點心。"],
    ["Grandpa loves ___, so we add cocoa to the mix.","chocolate","巧克力","爺爺喜歡巧克力，所以我們在麵糊裡加了可可粉。"],
    ["I use a wooden ___ to stir the mix.","spoon","湯匙","我用木湯匙攪拌麵糊。"],
    ["When the ___ is ready, we take it out of the oven.","cake","蛋糕","蛋糕烤好後，我們就把它從烤箱裡拿出來。"],
    ["My cousin puts one big ___ on top and lights it.","candle","蠟燭","表弟在蛋糕上插了一根大蠟燭，然後點燃它。"],
    ["Grandpa closes his eyes to make a ___.","wish","願望","爺爺閉上眼睛許願。"],
    ["We ask him to ___ out the little flame.","blow","吹","我們請他吹熄小火苗。"],
    ["He cuts the first ___ and gives it to me.","piece","塊","他切下第一塊蛋糕，遞給我。"],
    ["I put it on a ___ to catch the crumbs.","plate","盤子","我把蛋糕放在盤子上，免得碎屑掉得到處都是。"]
  ]},
  {title:"At the Animal Shelter", zh:"動物收容所的一天", rows:[
    ["A small ___ runs to meet us at the shelter.","puppy","幼犬","一隻小狗跑來收容所門口迎接我們。"],
    ["Its ___ wags so fast that its whole body moves.","tail","尾巴","牠的尾巴搖得好快，全身都跟著動。"],
    ["My job is to ___ it before we go outside.","feed","餵食","出門前，我的工作是先餵牠吃東西。"],
    ["I put its food in a round ___ on the floor.","bowl","碗","我把飼料裝進圓碗裡，放在地板上。"],
    ["After eating, it brings me a soft ___ shaped like a duck.","toy","玩具","吃完後，牠叼來一隻鴨子形狀的布玩具。"],
    ["I ___ it across the yard for the puppy to chase.","throw","投擲","我把玩具丟向院子的另一邊，讓小狗追。"],
    ["A quiet ___ watches us and gives a soft meow.","cat","貓","一隻安靜的貓看著我們，輕輕喵了一聲。"],
    ["She is ___ and hides when new people come near.","shy","害羞的","牠很害羞，陌生人一靠近就躲起來。"],
    ["I sit still until she comes close enough to ___ my hand with her nose.","touch","碰觸","我靜靜坐著，直到牠靠過來用鼻子碰我的手。"],
    ["At last she rests her head on my ___ and falls asleep.","knee","膝蓋","最後，牠把頭靠在我的膝蓋上睡著了。"]
  ]},
  {title:"One Song for the Concert", zh:"為音樂會練一首歌", rows:[
    ["Our school ___ meets on Fridays to make music together.","band","樂團","學校樂團每週五集合，一起演奏音樂。"],
    ["Mia plays the ___, pressing the black and white keys.","piano","鋼琴","米雅彈鋼琴，手指按著黑白琴鍵。"],
    ["Ben holds a ___ under his chin and draws a bow across its strings.","violin","小提琴","班把小提琴靠在下巴下方，拉動琴弓。"],
    ["I beat a big ___ with two wooden sticks.","drum","鼓","我用兩根木棒敲一面大鼓。"],
    ["We choose a short ___ that everyone knows how to sing.","song","歌曲","我們選了一首大家都會唱的短歌。"],
    ["Our ___ steps up to the microphone.","singer","歌手","我們的歌手走到麥克風前。"],
    ["At first my drum is too ___ for us to hear her.","loud","大聲的","一開始我的鼓聲太大，大家聽不見她的聲音。"],
    ["I tap more softly and ___ to her voice.","listen","聆聽","我敲得輕一點，仔細聆聽她的歌聲。"],
    ["We ___ the last line three times.","repeat","重複","我們把最後一句重複了三次。"],
    ["At the concert, our families ___ when we finish.","clap","拍手","音樂會上，我們演奏完，家人都拍手鼓掌。"]
  ]},
  {title:"A Picnic with No Cups", zh:"忘了帶杯子的野餐", rows:[
    ["We spread a blanket for our ___ on the grass.","picnic","野餐","我們把毯子鋪在草地上，準備野餐。"],
    ["Dad opens the ___ and takes out our lunch.","basket","提籃","爸爸打開提籃，拿出我們的午餐。"],
    ["I get a ___ with cheese between two slices of bread.","sandwich","三明治","我分到一份兩片麵包夾起司的三明治。"],
    ["My brother peels a yellow ___ before eating it.","banana","香蕉","弟弟先把黃色的香蕉剝皮再吃。"],
    ["Dad cuts a big ___ with green skin and red flesh.","watermelon","西瓜","爸爸切開一顆綠皮紅肉的大西瓜。"],
    ["After eating, we are ___ and want a drink.","thirsty","口渴的","吃完後，我們口渴了，想喝點東西。"],
    ["Dad has tea in a bottle, but he cannot find a single ___.","cup","杯子","爸爸帶了一瓶茶，卻連一個杯子也找不到。"],
    ["He decides to ___ some paper cups from a shop nearby.","buy","購買","他決定去附近的商店買幾個紙杯。"],
    ["While he is away, we watch an ___ carry a crumb into a tiny hole.","ant","螞蟻","爸爸離開時，我們看著一隻螞蟻把碎屑搬進小洞裡。"],
    ["Dad returns and pours the ___ he made from fresh leaves.","tea","茶","爸爸回來後，倒出他用新鮮茶葉泡的茶。"]
  ]},
  {title:"The Class Shop", zh:"班上的小商店", rows:[
    ["For our school fair, we set up a ___ in the classroom.","shop","商店","為了學校園遊會，我們在教室裡開了一家小商店。"],
    ["We ___ old storybooks to raise money for new ones.","sell","販賣","我們賣舊故事書，籌錢買新書。"],
    ["Each book has a ___ written on a small sticker.","price","價格","每本書的小貼紙上都標了價格。"],
    ["A boy takes out his ___ to see how much cash he has.","wallet","錢包","一個男孩拿出錢包，看看自己有多少現金。"],
    ["He asks how much the blue book will ___.","cost","要價","他問那本藍色的書要多少錢。"],
    ["At only ten dollars, the book is quite ___.","cheap","便宜的","那本書只要十元，相當便宜。"],
    ["He gives me fifty dollars to ___ for it.","pay","付款","他給我五十元付書錢。"],
    ["I give him forty dollars in ___.","change","找零","我找了他四十元。"],
    ["Before he leaves, I ask him to ___ the coins.","count","數一數","他離開前，我請他數數硬幣。"],
    ["At the end of the day, we put our earnings in the ___.","bank","銀行","活動結束後，我們把賺到的錢存進銀行。"]
  ]},
  {title:"A Postcard from the Island", zh:"來自小島的明信片", rows:[
    ["On vacation I visit an ___ with sea on every side.","island","島嶼","假期裡，我到了一座四面環海的小島。"],
    ["I choose a ___ with a picture on one side and space to write on the other.","postcard","明信片","我挑了一張明信片，一面有圖，另一面可以寫字。"],
    ["It shows a white ___ where people build sand castles.","beach","沙灘","圖中有一片白色沙灘，人們會在那裡堆沙堡。"],
    ["In the picture, a small ___ floats just off the shore.","boat","小船","圖中有一艘小船，就漂在離岸不遠處。"],
    ["I ___ a message on the back with my pen.","write","寫","我用筆在背面寫了幾句話。"],
    ["I put my aunt's ___ above her address.","name","姓名","我在地址上方寫下阿姨的姓名。"],
    ["Next I stick a ___ in the top right corner.","stamp","郵票","接著我在右上角貼了一張郵票。"],
    ["I go to the ___ to mail the card.","post office","郵局","我到郵局寄這張卡片。"],
    ["The clerk says it will ___ at my aunt's house on Friday.","arrive","抵達","櫃檯人員說卡片會在星期五送到阿姨家。"],
    ["I hope my aunt will ___ when she reads my joke.","smile","微笑","我希望阿姨讀到我的笑話時會微微一笑。"]
  ]},
  {title:"Our First Soccer Match", zh:"第一場足球賽", rows:[
    ["We meet after school for our first ___ match.","soccer","足球","放學後，我們集合參加第一場足球賽。"],
    ["Everyone on our ___ wears the same blue shirt.","team","隊伍","我們隊上每個人都穿著一樣的藍色上衣。"],
    ["Before the match, we ___ kicking the ball to each other.","practice","練習","比賽前，我們練習互相傳球。"],
    ["I tie the laces on my left ___ so I will not trip.","shoe","鞋子","我把左腳鞋子的鞋帶繫好，免得絆倒。"],
    ["When the whistle blows, I ___ as fast as I can.","run","跑","哨聲一響，我就全速奔跑。"],
    ["I ___ the ball to Ben because he is closer to the goal.","pass","傳球","我把球傳給班，因為他離球門比較近。"],
    ["With one strong ___, Ben sends the ball into the net.","kick","踢球","班用力一踢，球就進了網。"],
    ["Our friends ___ from the side of the field.","cheer","歡呼","朋友們在場邊歡呼。"],
    ["We ___ the match by just one goal.","win","贏得","我們以一球之差贏得比賽。"],
    ["Our coach is ___ of how well we played together.","proud","驕傲的","教練為我們的團隊合作感到驕傲。"]
  ]},
  {title:"A Visit to the Dentist", zh:"看牙醫的一天", rows:[
    ["One back ___ hurts when I bite down.","tooth","牙齒","我一咬下去，後面有一顆牙齒就痛。"],
    ["Mom takes me to a ___ to have it checked.","dentist","牙醫","媽媽帶我去看牙醫，檢查那顆牙齒。"],
    ["At the front desk, I show the woman my health insurance ___.","card","卡片","在櫃檯，我把健保卡拿給接待人員看。"],
    ["She asks me to ___ until my name is called.","wait","等候","她請我等候叫號。"],
    ["Soon I sit in a big ___ that leans back.","chair","椅子","很快，我就坐上一張椅背能往後傾的大椅子。"],
    ["A bright ___ shines above my face.","lamp","燈","一盞明亮的燈從上方照著我的臉。"],
    ["I open my ___ as wide as I can.","mouth","嘴巴","我盡量把嘴巴張大。"],
    ["At first I am ___, so Mom holds my hand.","afraid","害怕的","一開始我有點害怕，媽媽就握著我的手。"],
    ["After fixing the tooth, the dentist shows me how to ___ my teeth gently.","brush","刷","補好牙齒後，牙醫示範如何輕輕刷牙。"],
    ["I promise to do it ___ a day, once in the morning and once at night.","twice","兩次","我答應一天刷兩次，早上一次，晚上一次。"]
  ]},
  {title:"A Bridge Made of Paper", zh:"用紙造一座橋", rows:[
    ["In ___ class, we test how much weight a paper bridge can hold.","science","自然科學","自然課時，我們測試紙橋能承受多少重量。"],
    ["Each group gets one sheet of ___ from the printer.","paper","紙","每組都拿到一張影印用紙。"],
    ["We use a ___ to measure the space between two books.","ruler","尺","我們用尺量兩本書之間的距離。"],
    ["We place a coin in the ___ of the sheet, halfway between the books.","middle","中央","我們在紙的正中央放上一枚硬幣，就在兩本書的中間。"],
    ["The coin makes the paper ___ onto the desk.","fall","落下","只放一枚硬幣，紙的中央就塌到了桌上。"],
    ["We ___ to fold the sheet like a fan and try again.","decide","決定","我們決定把紙折成扇形再試一次。"],
    ["This time our bridge is ___ enough to hold ten coins.","strong","堅固的","這次紙橋夠堅固，可以撐住十枚硬幣。"],
    ["We add one more coin to ___ its limit.","test","測試","我們又放上一枚硬幣，測試它的極限。"],
    ["I draw the new ___ of the folded sheet in my notebook.","shape","形狀","我在筆記本裡畫下紙折過以後的形狀。"],
    ["Then we ___ to the class why the folds helped.","explain","解釋","最後，我們向全班解釋那些摺痕為什麼有用。"]
  ]},
  {title:"The School Play", zh:"第一次上臺演戲", rows:[
    ["Our English ___ puts on a play for the school.","club","社團","我們英文社要為全校演一齣戲。"],
    ["In the story, a ___ wears a gold crown and loses his horse.","king","國王","故事裡，一位戴著金色王冠的國王弄丟了他的馬。"],
    ["I play the ___, the woman who rules beside him.","queen","王后","我飾演和國王一起治理國家的王后。"],
    ["Our palace is a cardboard ___ with four tall towers.","castle","城堡","我們的王宮是一座用紙板做的城堡，有四座高塔。"],
    ["My brother plays a ___ who guards its entrance.","soldier","士兵","我哥哥演一名守在城堡入口的士兵。"],
    ["He wears a gray ___ like the other guards.","uniform","制服","他和其他衛兵一樣，穿著灰色制服。"],
    ["When he hears a ___ at the gate, he opens it.","knock","敲門聲","他聽見敲門聲，就把門打開。"],
    ["A girl leads the missing ___ in by a rope.","horse","馬","一個女孩用繩子牽著走失的馬進來。"],
    ["She says one funny ___ about the horse eating her hat.","sentence","句子","她說了一句逗趣的話，講那匹馬怎麼把她的帽子吃掉了。"],
    ["The children in the audience ___ at her joke.","laugh","笑","臺下的孩子聽了她的笑話都笑了。"]
  ]},
  {title:"A Night at Camp", zh:"營地的一夜", rows:[
    ["Our class goes to ___ beside a lake for one night.","camp","露營","我們班到湖邊露營一晚。"],
    ["We follow a narrow path up a small ___.","hill","小山丘","我們沿著一條小路登上一座小山丘。"],
    ["From the top, we see the round ___ far below us.","lake","湖","從山丘頂端望去，我們看到下方那座圓圓的湖。"],
    ["By ___, the sun is low and our tents are ready.","evening","傍晚","到了傍晚，太陽低垂，我們也把帳篷搭好了。"],
    ["Our teacher builds a small ___ to keep us warm.","fire","火堆","老師生了一小堆火，讓大家取暖。"],
    ["After sunset, it grows too ___ to see the path.","dark","昏暗的","日落後天色變暗，我們已經看不清小路。"],
    ["A full ___ rises above the tents.","moon","月亮","一輪滿月升上帳篷上方的天空。"],
    ["Beside it I spot one bright ___ twinkling in the sky.","star","星星","我看見它旁邊有一顆明亮的星星在天空中閃爍。"],
    ["I pull a warm ___ over my shoulders.","blanket","毯子","我拉起一條暖和的毯子披在肩上。"],
    ["Inside my tent, I hear a ___ calling from the water.","frog","青蛙","進了帳篷，我聽見水邊傳來青蛙的叫聲。"]
  ]},
  {title:"Grandma's Video Call", zh:"外婆的視訊電話", rows:[
    ["Grandma wants to see my face on her ___.","computer","電腦","外婆想用電腦看看我的臉。"],
    ["I send her an ___ with a link to our call.","e-mail","電子郵件","我寄給她一封電子郵件，裡面附有通話連結。"],
    ["She moves the ___ across her desk and clicks the link.","mouse","滑鼠","她移動桌上的滑鼠，點了連結。"],
    ["At first her ___ shows only a black square.","screen","螢幕","起初，她的螢幕上只有一個黑色方框。"],
    ["I can hear her ___ saying hello, but I cannot see her.","voice","嗓音","我聽得到她打招呼的聲音，卻看不到她。"],
    ["I ask her to turn on the ___ so I can see her face.","camera","攝影機","我請她打開攝影機，這樣我就能看到她的臉。"],
    ["Now we can have a ___ call and see each other at last.","video","視訊","現在我們終於可以透過視訊通話看到彼此。"],
    ["My baby brother leans in to say ___ to Grandma.","hello","你好","我的小弟弟也湊過來跟外婆說你好。"],
    ["She tells us a short ___ about Mom as a little girl.","story","故事","她說了一個媽媽小時候的小故事。"],
    ["We plan to call her ___ next Sunday.","again","再一次","我們打算下星期天再打給她。"]
  ]},
  {title:"The Jacket That Fit", zh:"一件剛剛好的外套", rows:[
    ["My old ___ will not close, so Dad takes me shopping.","jacket","外套","我的舊外套已經扣不起來了，爸爸就帶我去買衣服。"],
    ["A ___ in the clothing store comes over to help.","clerk","店員","服飾店裡的一位店員走過來幫忙。"],
    ["She asks what ___ I usually wear.","size","尺寸","她問我平常穿什麼尺寸。"],
    ["I ask to ___ on the blue one first.","try","試穿","我想先試穿那件藍色的。"],
    ["Its sleeves are too ___ and hide my hands.","long","長的","它的袖子太長，連我的手都遮住了。"],
    ["The next one feels too tight across my left ___.","shoulder","肩膀","下一件的左肩部位又太緊。"],
    ["She brings me a third one in my favorite ___.","color","顏色","她拿來第三件，是我最喜歡的顏色。"],
    ["It is ___, like the grapes in our yard.","purple","紫色的","它是紫色的，就像我們院子裡的葡萄。"],
    ["I can move easily in it because it is so ___.","comfortable","舒服的","這件穿起來很舒服，我活動起來很自在。"],
    ["I leave the store wearing it over my white ___.","shirt","襯衫","我把它套在白襯衫外面，穿著它走出店門。"]
  ]}
];

export const extraReadings = readings.map(({title, zh, rows}, index) => {
  const parts = [''], answers = [], meanings = [], explanations = [], sentenceTranslations = [];
  for (const [sentence, word, meaning, translation] of rows) {
    const [before, after] = sentence.split('___');
    parts[parts.length - 1] += (answers.length ? ' ' : '') + before;
    parts.push(after);
    answers.push(word);
    meanings.push(meaning);
    explanations.push('完整句：' + sentence.replace('___', word));
    sentenceTranslations.push(translation);
  }
  return {id:'core-reading-' + (index + 1), title, zh, cat:'基礎閱讀', source:'原創分級教材',
    color:['peach','mint','lavender','blue'][index % 4], symbol:'Aa', parts, answers, meanings,
    explanations, sentenceTranslations, translation:sentenceTranslations.join('')};
});

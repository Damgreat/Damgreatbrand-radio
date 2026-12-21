
/* ================= CATALOGUE: public-domain classics sourced from Project Gutenberg =================
   Every author/book below was verified in Project Gutenberg catalogue records (public domain in the USA).
   Covers are the Gutenberg cover images, stored under assets/covers/. Descriptions/bios are original. */
var IMG=['https://damgreatbrand-book-radio.vercel.app/assets/hero-1.webp','https://damgreatbrand-book-radio.vercel.app/assets/hero-2.webp','https://damgreatbrand-book-radio.vercel.app/assets/hero-1.webp','https://damgreatbrand-book-radio.vercel.app/assets/hero-2.webp'];
var HOSTS=[
 {id:'h1',name:'Host to be announced',role:'Classics Spotlight',bio:'The host for this programme will be announced by DAMGREATBRAND Book Radio.'},
 {id:'h2',name:'Host to be announced',role:'The Book Talk',bio:'The host for this programme will be announced by DAMGREATBRAND Book Radio.'},
 {id:'h3',name:'Host to be announced',role:'Literary Conversations',bio:'The host for this programme will be announced by DAMGREATBRAND Book Radio.'},
 {id:'h4',name:'Host to be announced',role:'The Classics Hour',bio:'The host for this programme will be announced by DAMGREATBRAND Book Radio.'},
 {id:'h5',name:'Host to be announced',role:'Book Club Live',bio:'The host for this programme will be announced by DAMGREATBRAND Book Radio.'}];
var AUTHORS=[
 {id:'a1',name:'Frederick Douglass',years:'1818–1895',born:1818,country:'United States',lang:'English',genres:['Autobiography','Abolitionist Writing'],color:'#31556e',src:'https://www.gutenberg.org/ebooks/23',bio:'American abolitionist, orator and writer who escaped slavery and became one of the most powerful voices against it. His autobiographies remain landmark works of American literature.'},
 {id:'a2',name:'W. E. B. Du Bois',years:'1868–1963',born:1868,country:'United States',lang:'English',genres:['Essays','History','Sociology'],color:'#6d4c7d',src:'https://www.gutenberg.org/ebooks/408',bio:'American scholar, historian and civil-rights leader. His essays on race, identity and education shaped generations of thought in the United States and beyond.'},
 {id:'a3',name:'Booker T. Washington',years:'1856–1915',born:1856,country:'United States',lang:'English',genres:['Autobiography','Education'],color:'#2f5d50',src:'https://www.gutenberg.org/ebooks/2376',bio:'American educator and author who rose from slavery to found Tuskegee Institute and became a leading voice on education and self-reliance.'},
 {id:'a4',name:'Paul Laurence Dunbar',years:'1872–1906',born:1872,country:'United States',lang:'English',genres:['Poetry','Fiction'],color:'#9a4a1f',src:'https://www.gutenberg.org/ebooks/18338',bio:'American poet and novelist, the first African American writer to gain national prominence in the United States, celebrated for both dialect and standard-English verse.'},
 {id:'a5',name:'Charles W. Chesnutt',years:'1858–1932',born:1858,country:'United States',lang:'English',genres:['Fiction','Short Stories'],color:'#444f7a',src:'https://www.gutenberg.org/ebooks/11666',bio:'American author whose stories and novels explored race, identity and life in the post-Civil War South with wit and psychological depth.'},
 {id:'a6',name:'Jane Austen',years:'1775–1817',born:1775,country:'England',lang:'English',genres:['Romance','Domestic Fiction','Satire'],color:'#8a2f4b',src:'https://www.gutenberg.org/ebooks/1342',bio:'English novelist whose sharp, funny stories of love, money and manners — written with unmatched irony — have never gone out of print or out of readers’ hearts.'},
 {id:'a7',name:'Mary Shelley',years:'1797–1851',born:1797,country:'England',lang:'English',genres:['Gothic Fiction','Science Fiction'],color:'#37505a',src:'https://www.gutenberg.org/ebooks/84',bio:'English writer who, as a teenager, created Frankenstein — a founding work of science fiction and a lasting meditation on ambition and responsibility.'},
 {id:'a8',name:'Bram Stoker',years:'1847–1912',born:1847,country:'Ireland',lang:'English',genres:['Gothic Fiction','Horror'],color:'#5d2a2a',src:'https://www.gutenberg.org/ebooks/345',bio:'Irish author and theatre manager best known for Dracula, the novel that defined the modern vampire story.'},
 {id:'a9',name:'Arthur Conan Doyle',years:'1859–1930',born:1859,country:'Scotland',lang:'English',genres:['Detective Fiction','Mystery'],color:'#5d4037',src:'https://www.gutenberg.org/ebooks/1661',bio:'Scottish physician and writer who created Sherlock Holmes, the detective whose methods reshaped mystery fiction forever.'},
 {id:'a10',name:'Louisa May Alcott',years:'1832–1888',born:1832,country:'United States',lang:'English',genres:['Domestic Fiction','Family Stories'],color:'#7a5a12',src:'https://www.gutenberg.org/ebooks/514',bio:'American novelist whose warm, vivid stories of family life — above all Little Women — have been loved by readers for more than 150 years.'}];
function pgBook(id,title,author,gid,genre,subjects,desc){
 return {id:id,title:title,author:author,gid:gid,genre:genre,subjects:subjects,lang:'English',
  cover:'https://www.gutenberg.org/cache/epub/'+gid+'/pg'+gid+'.cover.medium.jpg',read:'https://www.gutenberg.org/ebooks/'+gid,desc:desc};}
var BOOKS=[
 pgBook('b1','Narrative of the Life of Frederick Douglass, an American Slave','a1',23,'Autobiography',['African American abolitionists — Biography','Enslaved persons — United States — Biography'],'Douglass tells, in his own words, how he endured slavery, taught himself to read, and escaped to freedom — a short, searing classic that changed American history.'),
 pgBook('b2','My Bondage and My Freedom','a1',202,'Autobiography',['Enslaved persons — Maryland','Abolitionists — United States — Biography'],'Douglass’s fuller second autobiography: his years in slavery, his escape, and his rise as an abolitionist speaker and writer.'),
 pgBook('b3','The Souls of Black Folk','a2',408,'Essays',['African Americans','Essays, Letters & Speeches'],'Du Bois’s landmark collection of essays on race, identity, education and the “double-consciousness” of Black life in America — essential, eloquent and still urgently read.'),
 pgBook('b4','Up from Slavery: An Autobiography','a3',2376,'Autobiography',['Tuskegee Institute','African Americans — Biography','Educators — United States — Biography'],'Washington’s inspiring account of his journey from slavery to founding Tuskegee Institute, and his philosophy of education and perseverance.'),
 pgBook('b5','The Complete Poems of Paul Laurence Dunbar','a4',18338,'Poetry',['African Americans — Poetry','American Literature'],'The collected verse of Paul Laurence Dunbar — lyrics of love, faith, humour and Black life, in both dialect and standard English.'),
 pgBook('b6','The Sport of the Gods','a4',17854,'Fiction',['Domestic fiction','African American families — Fiction','Rural-urban migration — Fiction'],'Dunbar’s novel of a Black family torn between the rural South and the temptations and dangers of New York City.'),
 pgBook('b7','The Conjure Woman','a5',11666,'Short Stories',['African Americans — Fiction','Southern States — Social life and customs — Fiction'],'Chesnutt’s celebrated story collection, where an old storyteller’s tales of conjure and slavery carry sharp truths about race and power.'),
 pgBook('b8','Pride and Prejudice','a6',1342,'Romance',['England — Fiction','Love stories','Sisters — Fiction','Domestic fiction'],'Elizabeth Bennet spars with the proud Mr Darcy in Austen’s sparkling comedy of love, class and first impressions — perhaps the most loved novel in English.'),
 pgBook('b9','Emma','a6',158,'Romance',['Humorous stories','England — Fiction','Love stories'],'Emma Woodhouse, clever and confident, meddles in everyone’s love life but her own in Austen’s most perfectly plotted comedy.'),
 pgBook('b10','Frankenstein; or, The Modern Prometheus','a7',84,'Gothic Fiction',['Science fiction','Horror tales','Gothic fiction','Monsters — Fiction'],'Victor Frankenstein brings a creature to life and abandons it — Mary Shelley’s haunting story of ambition, loneliness and responsibility.'),
 pgBook('b11','Dracula','a8',345,'Horror',['Horror tales','Epistolary fiction','Gothic fiction','Vampires — Fiction'],'Told through letters and diaries, Stoker’s chilling tale of Count Dracula’s journey from Transylvania to England defined vampire fiction.'),
 pgBook('b12','The Adventures of Sherlock Holmes','a9',1661,'Detective Fiction',['Private investigators — England — Fiction','Detective and mystery stories'],'Twelve classic cases — from A Scandal in Bohemia to The Adventure of the Copper Beeches — with Holmes and Watson at their best.'),
 pgBook('b13','The Hound of the Baskervilles','a9',2852,'Detective Fiction',['Detective and mystery stories','Dogs — Fiction','Blessing and cursing — Fiction'],'A spectral hound, a cursed family and the foggy moor: Holmes’s most famous full-length mystery.'),
 pgBook('b14','Little Women','a10',514,'Domestic Fiction',['Autobiographical fiction','Sisters — Fiction','Family life — New England — Fiction'],'Meg, Jo, Beth and Amy March grow up, dream, quarrel and find their paths in Alcott’s beloved story of sisterhood.'),
 pgBook('b15','Little Men: Life at Plumfield with Jo’s Boys','a10',2788,'Domestic Fiction',['Boarding schools — Fiction','Family life — New England — Fiction'],'Jo March, now running a school at Plumfield, guides a lively household of boys — the warm sequel to Little Women.')];
var SHOWS=[
 {id:'s1',name:'Classics Spotlight',host:'h1',genre:'Classic Readings',color:'#6d4c7d',slot:'Weekdays · 10:00',desc:'One great book in the spotlight each week — readings, context and conversation about the classics that shaped literature.'},
 {id:'s2',name:'The Book Talk',host:'h2',genre:'Discussion',color:'#31556e',slot:'Weekdays · 12:00',desc:'The classics everyone is reading, argued over with love by readers, teachers and critics.'},
 {id:'s3',name:'Literary Conversations',host:'h3',genre:'World Literature',color:'#8a2f4b',slot:'Mon/Wed/Fri · 14:00',desc:'Great books across borders and centuries — the stories that travelled the world and still speak today.'},
 {id:'s4',name:'The Classics Hour',host:'h4',genre:'Readings',color:'#9a4a1f',slot:'Weekdays · 16:00',desc:'An hour of readings from the public-domain shelf: first chapters, famous scenes and poems read aloud.'},
 {id:'s5',name:'Publisher’s Corner',host:'h4',genre:'Publishing',color:'#444f7a',slot:'Tuesdays · 11:00',desc:'Editors and publishers on how books are made, marketed and championed today.'},
 {id:'s6',name:'Behind the Book',host:'h1',genre:'Craft',color:'#2f5d50',slot:'Thursdays · 15:00',desc:'Drafts, dead ends and breakthroughs — how the great books actually got written, and what writers can learn from them.'},
 {id:'s7',name:'Book Club Live',host:'h5',genre:'Book Clubs',color:'#7a5a12',slot:'Sundays · 17:00',desc:'Our global book club meets live around a classic pick: readers everywhere, one book, zero spoilers without warning.'},
 {id:'s8',name:'Poetry Hour',host:'h3',genre:'Poetry',color:'#37505a',slot:'Fridays · 19:00',desc:'Great poems read aloud, with the stories and lives behind the lines.'}];
var EP_CATS=['Classic Readings','Book Discussions','Poetry Readings','Book Club Sessions','Literary Conversations','Writing Craft'];
/* Episode concepts: planned readings/discussions of public-domain classics.
   Historical authors are featured through their work — they did not appear on the programme. */
var EP_DEFS=[
 ['Reading: Pride and Prejudice — Chapter 1','s1','b8','Classic Readings',35],
 ['Reading: Narrative of the Life of Frederick Douglass — Chapter 1','s1','b1','Classic Readings',40],
 ['Discussion: The Souls of Black Folk and “Double-Consciousness”','s3','b3','Book Discussions',45],
 ['Reading: Frankenstein — The Creature’s Tale','s4','b10','Classic Readings',50],
 ['Poetry Reading: Paul Laurence Dunbar','s8','b5','Poetry Readings',30],
 ['Reading: The Adventures of Sherlock Holmes — A Scandal in Bohemia','s4','b12','Classic Readings',55],
 ['Book Club Session: Little Women, Part One','s7','b14','Book Club Sessions',60],
 ['Discussion: Up from Slavery and the Power of Education','s2','b4','Book Discussions',45],
 ['Reading: Emma — Chapter 1','s1','b9','Classic Readings',35],
 ['Reading: Dracula — Jonathan Harker’s Journal','s4','b11','Classic Readings',45],
 ['Discussion: The Conjure Woman — Stories Within Stories','s3','b7','Book Discussions',40],
 ['Reading: My Bondage and My Freedom — Learning to Read','s1','b2','Classic Readings',40],
 ['Book Club Session: Pride and Prejudice — Elizabeth and Darcy','s7','b8','Book Club Sessions',60],
 ['Reading: The Hound of the Baskervilles — The Curse','s4','b13','Classic Readings',45],
 ['Discussion: The Sport of the Gods — South to City','s2','b6','Book Discussions',40],
 ['Poetry & Prose: Dunbar Beyond the Dialect Poems','s8','b5','Poetry Readings',35],
 ['Writing Craft: Austen’s Irony — Lessons from Emma','s6','b9','Writing Craft',40],
 ['Writing Craft: Shelley at Eighteen — Writing Frankenstein','s6','b10','Writing Craft',40],
 ['Book Club Session: Little Men and the Plumfield School','s7','b15','Book Club Sessions',55],
 ['Literary Conversation: Douglass, Du Bois and Washington','s3','b3','Literary Conversations',55]];
var EPISODES=EP_DEFS.map(function(d,i){
 var book=null;BOOKS.forEach(function(b){if(b.id===d[2])book=b});
 return {id:'e'+(i+1),title:d[0],show:d[1],book:d[2],guest:book.author,cat:d[3],mins:d[4],
  desc:'Programme concept: a planned DAMGREATBRAND Book Radio session built around this public-domain classic, with readings and listener discussion. Date to be announced.'};});
var EVENTS=[
 {id:'ev1',title:'Reading Session: Pride and Prejudice, Chapter 1',type:'Reading Session',host:'h1',guest:'a6',book:'b8',desc:'A live reading and discussion of the opening of Jane Austen’s Pride and Prejudice, with audience questions.'},
 {id:'ev2',title:'Book Club Session: The Souls of Black Folk',type:'Book Club Session',host:'h5',guest:'a2',book:'b3',desc:'Our reading group discusses W. E. B. Du Bois’s essays — bring your copy and your questions.'},
 {id:'ev3',title:'Poetry Evening: Paul Laurence Dunbar',type:'Poetry Reading',host:'h3',guest:'a4',book:'b5',desc:'An evening of Dunbar’s poems read aloud, from dialect verse to his lyrical standard-English work.'},
 {id:'ev4',title:'Reading Session: Frankenstein',type:'Reading Session',host:'h4',guest:'a7',book:'b10',desc:'Mary Shelley’s Frankenstein read and discussed — ambition, creation and the creature’s own voice.'},
 {id:'ev5',title:'Book Club Session: Little Women',type:'Book Club Session',host:'h5',guest:'a10',book:'b14',desc:'Meg, Jo, Beth and Amy: a global book-club conversation on Louisa May Alcott’s beloved novel.'}];
var CLUBS=[
 {id:'c1',name:'The Austen Circle',book:'b8',desc:'Jane Austen, one novel at a time — starting with Pride and Prejudice. Meets on Book Club Live.',privacy:'Public'},
 {id:'c2',name:'Voices of Freedom',book:'b1',desc:'Douglass, Du Bois, Washington, Dunbar and Chesnutt: the great African American classics, read and discussed together.',privacy:'Public'},
 {id:'c3',name:'Gothic Nights',book:'b10',desc:'Frankenstein, Dracula and the dark side of the classics shelf — one chilling read a month.',privacy:'Public'},
 {id:'c4',name:'The March Family Readers',book:'b14',desc:'Little Women and Little Men with readers of every generation. New members welcome.',privacy:'Public'}];
var NEWS=[
 {id:'n1',kicker:'Classics Feature',book:'b8',title:'Why Pride and Prejudice Still Rules the Reading List',desc:'Two centuries on, Elizabeth Bennet’s wit still wins every poll. We look at what makes Austen’s comedy endlessly re-readable.',body:'Jane Austen published Pride and Prejudice in 1813, and readers have never let it go. The secret is not just the romance: it is the precision of the irony, the economy of every scene, and a heroine who thinks faster than everyone around her. In our Classics Spotlight sessions we read the opening chapters aloud and unpack how Austen builds a whole society out of drawing-room conversation. The full text is free to read on Project Gutenberg (eBook #1342).'},
 {id:'n2',kicker:'Voices of Freedom',book:'b1',title:'Frederick Douglass: The Book That Fought Slavery',desc:'His 1845 Narrative was a bestseller and a weapon. Why Douglass’s own story still matters on air and on the page.',body:'When Frederick Douglass published his Narrative in 1845, it sold thousands of copies and forced readers to face slavery through the eyes of a man who had escaped it. Douglass wrote that learning to read was his pathway from slavery to freedom — a theme our reading sessions return to again and again. Read the Narrative free on Project Gutenberg (eBook #23), and its fuller sequel My Bondage and My Freedom (#202).'},
 {id:'n3',kicker:'Classics Feature',book:'b10',title:'Frankenstein at 200: The Teenager Who Invented Sci-Fi',desc:'Mary Shelley was eighteen when she began Frankenstein. Two centuries later, her questions are ours.',body:'Mary Shelley began Frankenstein as a teenager during a ghost-story contest, and produced a founding work of science fiction. The novel is less about a monster than about a creator who abandons what he made — a story of ambition, loneliness and responsibility that speaks directly to our age of artificial intelligence. Read it free on Project Gutenberg (eBook #84).'},
 {id:'n4',kicker:'Poetry',book:'b5',title:'Paul Laurence Dunbar: America’s First Black Literary Star',desc:'The poet who wrote in two voices — and the complete poems our Poetry Hour is built around.',body:'Paul Laurence Dunbar, the son of formerly enslaved parents, became the first African American writer to achieve national prominence in the United States. He wrote celebrated dialect poems and equally fine standard-English lyrics, and worried that readers only wanted one of his voices. Our Poetry Hour readings draw on The Complete Poems of Paul Laurence Dunbar, free on Project Gutenberg (eBook #18338).'},
 {id:'n5',kicker:'Book Clubs',book:'b14',title:'Little Women and the Rise of the Global Reading Group',desc:'Clubs that meet across time zones are choosing slower, deeper reads — starting with Alcott.',body:'Book clubs that meet online across time zones are rediscovering the pleasures of slow reading: one classic, discussed deeply, over several weeks. Louisa May Alcott’s Little Women (Project Gutenberg eBook #514) is a favourite — four sisters, four ambitions, and endless material for conversation. Join The March Family Readers club to read along.'},
 {id:'n6',kicker:'Mystery',book:'b12',title:'Sherlock Holmes: The Detective Who Never Retires',desc:'From A Scandal in Bohemia to the Hound of the Baskervilles, Doyle’s cases still set the standard.',body:'Arthur Conan Doyle’s Sherlock Holmes stories invented the modern detective: observation, deduction and a narrator, Dr Watson, who makes genius readable. Our Classics Hour readings begin with The Adventures of Sherlock Holmes (Project Gutenberg eBook #1661) and the great moorland mystery The Hound of the Baskervilles (#2852).'}];
var PLANS=[
 {id:'free',name:'Free',price:'$0',per:'forever',feats:['Live radio','Selected episodes','Author directory','Book discovery']},
 {id:'premium',name:'Premium',price:'$9',per:'per month (demo price)',feats:['Full on-demand library','Exclusive interviews','Premium programs','Ad-free listening','Exclusive events'],featured:true},
 {id:'author',name:'Author',price:'$19',per:'per month (demo price)',feats:['Author profile','Promotional opportunities','Featured placement','Interview opportunities','Book launch opportunities']},
 {id:'publisher',name:'Publisher',price:'$99',per:'per month (demo price)',feats:['Publisher profile','Campaign management','Promotional placements','Analytics']}];
var NOW={show:'s1',host:'h1',guest:'a6',book:'b8'};

/* ================= STATE (in-page demo state) ================= */
var state={route:'home',user:null,follows:{},saves:{},reminders:{},joined:{},fav:false,playing:false,
 streamUrl:'',plan:'free',submissions:[
  {id:'sub1',author:'Demo Author',email:'author@example.com',title:'The Salt Road Home',genre:'Historical',status:'Under Review',when:'2 days ago'},
  {id:'sub2',author:'Demo Poet',email:'poet@example.com',title:'Field Notes for Rain',genre:'Poetry',status:'Submitted',when:'5 hours ago'}],
 chat:[],reactions:{'❤️':0,'👏':0,'📚':0},chatMuted:false,
 votes:{},voted:null,reviews:[],pastReviews:{},bookChat:[],community:[],
 hubRegion:'All',hubIdx:0,tourPaused:false,serviceTab:'profile',searchQuery:''};
function byId(list,id){for(var i=0;i<list.length;i++)if(list[i].id===id)return list[i];return null}
function authorName(id){var a=byId(AUTHORS,id);return a?a.name:id}
function hostName(id){var h=byId(HOSTS,id);return h?h.name:id}
function showName(id){var s=byId(SHOWS,id);return s?s.name:id}
function bookTitle(id){var b=byId(BOOKS,id);return b?b.title:id}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function initials(n){return n.split(' ').map(function(w){return w[0]}).slice(0,2).join('')}
function toast(msg){var t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove('show')},3200)}
function waveHTML(n){var s='';for(var i=0;i<(n||28);i++){s+='<i style="animation-delay:'+(i*0.07)+'s"></i>'}return s}
function demoTag(){return ' <span class="demobadge">Demo stream</span>'}
function fmtCountdown(ms){
 if(ms<=0)return 'Live now';
 var h=Math.floor(ms/3600000),m=Math.floor(ms%3600000/60000),s=Math.floor(ms%60000/1000);
 if(h>=24)return 'in '+Math.floor(h/24)+'d '+(h%24)+'h';
 return 'in '+h+'h '+m+'m '+s+'s';}
function eventDate(ev){return new Date(Date.now()+ev.inHours*3600000)}
function fmtWhen(d,tz){try{return new Intl.DateTimeFormat(undefined,{weekday:'short',month:'short',day:'numeric',hour:'numeric',minute:'2-digit',timeZone:tz||undefined,timeZoneName:'short'}).format(d)}catch(e){return d.toLocaleString()}}

/* ================= CARDS ================= */
function showCard(s){
 return '<article class="card"><p class="kicker">'+esc(s.genre)+' · '+esc(s.slot)+'</p><h3>'+esc(s.name)+'</h3>'+
 '<p>Host to be announced</p><p>'+esc(s.desc)+'</p>'+
 '<div class="foot"><button class="btn small gold" data-go="show:'+s.id+'">View Show</button>'+
 '<button class="btn small light" data-follow-show="'+s.id+'">'+(state.follows[s.id]?'Following ✓':'Follow')+'</button></div></article>';}
function authorCard(a){
 return '<article class="card"><div class="avatar" style="background:'+a.color+'" aria-hidden="true">'+initials(a.name)+'</div>'+
 '<p class="kicker">'+esc(a.years)+' · '+esc(a.country)+'</p><h3>'+esc(a.name)+'</h3><p>'+esc(a.genres.join(' · '))+'</p>'+
 '<div class="foot"><button class="btn small gold" data-go="author:'+a.id+'">View Author</button>'+
 '<button class="btn small light" data-follow="'+a.id+'">'+(state.follows[a.id]?'Following ✓':'Follow')+'</button></div></article>';}
function bookCard(b){
 return '<article class="card bookcard"><img class="coverimg" src="'+b.cover+'" alt="Cover of '+esc(b.title)+' (Project Gutenberg)">'+
 '<p class="kicker">'+esc(b.genre)+' · Gutenberg #'+b.gid+'</p><h3>'+esc(b.title)+'</h3><p>by '+esc(authorName(b.author))+'</p><p>'+esc(b.desc)+'</p>'+
 '<div class="foot"><button class="btn small gold" data-go="book:'+b.id+'">View Book</button>'+
 '<a class="btn small light" href="'+b.read+'" target="_blank" rel="noopener">Read Free ↗</a>'+
 '<button class="btn small light" data-save="'+b.id+'">'+(state.saves[b.id]?'Saved ✓':'Save')+'</button></div></article>';}
function episodeCard(e){
 return '<article class="card"><p class="kicker">'+esc(e.cat)+' · planned '+e.mins+' min</p><h3>'+esc(e.title)+'</h3>'+
 '<p>'+esc(showName(e.show))+' · featuring the work of '+esc(authorName(e.guest))+'</p><p>“'+esc(bookTitle(e.book))+'”</p>'+
 '<p><span class="demobadge">Programme concept — date TBA</span></p>'+
 '<div class="foot"><button class="btn small gold" data-go="book:'+e.book+'">View Book</button>'+
 '<button class="btn small light" data-save="'+e.id+'">'+(state.saves[e.id]?'Saved ✓':'Save')+'</button></div></article>';}
function eventCard(ev){
 return '<article class="card"><p class="kicker">'+esc(ev.type)+'</p><h3>'+esc(ev.title)+'</h3>'+
 '<p class="countdown">Date to be announced</p>'+
 '<p>'+esc(ev.desc)+'</p><div class="foot"><button class="btn small gold" data-remind="'+ev.id+'">'+(state.reminders[ev.id]?'Interest registered ✓':'Register Interest')+'</button>'+
 '<button class="btn small light" data-go="book:'+ev.book+'">View Book</button></div></article>';}
function sechead(title,sub,go,label){
 return '<div class="sechead"><div><h2>'+title+'</h2>'+(sub?'<p>'+sub+'</p>':'')+'</div>'+
 (go?'<button class="linkbtn" data-go="'+go+'">'+(label||'View all')+' →</button>':'')+'</div>';}
function pagehero(kicker,title,sub){
 return '<div class="pagehero"><div class="wrap"><p class="eyebrow">'+kicker+'</p><h1>'+title+'</h1><p>'+sub+'</p></div></div>';}
function newsForm(id){
 return '<form data-newsletter="'+id+'"><div class="grid2" style="align-items:start">'+
 '<div class="field"><span>Your name (optional)</span><input type="text" name="nname" placeholder="Full name"></div>'+
 '<div class="field"><span>Email *</span><input type="email" name="nemail" required placeholder="you@example.com"></div></div>'+
 '<p style="margin:18px 0 0"><button class="btn gold" type="submit">Subscribe to the Sunday Letter</button></p>'+
 '<p style="color:var(--mut);font-size:14px">Double opt-in confirmation is sent by the email provider once connected (see Admin → Integrations). This form validates and confirms in-page.</p>'+
 '<p class="formmsg" role="status"></p></form>';}
/* ================= HOME (journal structure) ================= */
function chead(eyebrow,title,sub){
 return '<div class="chead"><p class="eyebrow">'+eyebrow+'</p><h2>'+title+'</h2>'+(sub?'<p>'+sub+'</p>':'')+'</div>';}
var VOTE_BOOKS=['b8','b1','b14','b10','b3','b12','b11','b5','b9'];
var HUBS=[
 {city:'Lagos',country:'Nigeria',region:'Africa',tz:'Africa/Lagos',x:47,y:56,desc:'Our proposed founding West African reading hub — book-club sessions, author conversations and the Sunday Reading Letter begin here.'},
 {city:'Osogbo',country:'Nigeria',region:'Africa',tz:'Africa/Lagos',x:48.5,y:53,desc:'A growing literary community in Osun State, home to readers, writers and tech-creatives gathering around great books.'},
 {city:'Accra',country:'Ghana',region:'Africa',tz:'Africa/Accra',x:45,y:57,desc:'Readers across Ghana joining our classics clubs and live reading sessions.'},
 {city:'London',country:'United Kingdom',region:'Europe',tz:'Europe/London',x:46.5,y:27,desc:'Jane Austen and Mary Shelley country — our European hub for evening readings and publisher conversations.'},
 {city:'Edinburgh',country:'United Kingdom',region:'Europe',tz:'Europe/London',x:45.5,y:23,desc:'Arthur Conan Doyle’s city, and a natural home for our mystery readings and literary festivals coverage.'},
 {city:'Dublin',country:'Ireland',region:'Europe',tz:'Europe/Dublin',x:44,y:26,desc:'Bram Stoker’s Dublin anchors our Gothic Nights club and Irish literary conversations.'},
 {city:'New York',country:'United States',region:'North America',tz:'America/New_York',x:26,y:34,desc:'From Dunbar’s Sport of the Gods to today’s publishing houses — our North American hub.'},
 {city:'Baltimore',country:'United States',region:'North America',tz:'America/New_York',x:25,y:37,desc:'Frederick Douglass learned to read in Baltimore; our Voices of Freedom club honours that legacy here.'},
 {city:'Boston',country:'United States',region:'North America',tz:'America/New_York',x:27.5,y:32,desc:'Louisa May Alcott’s New England — home of The March Family Readers.'}];
var WEEK=[
 [['s1',9,0],['s2',11,0],['s3',13,0]],
 [['s4',9,0],['s5',10,0],['s2',12,0]],
 [['s1',9,0],['s3',13,0],['s6',15,0]],
 [['s4',9,0],['s2',11,0],['s6',14,0]],
 [['s1',9,0],['s3',13,0],['s8',18,0]],
 [['s7',10,0],['s4',15,0],['s8',18,0]],
 [['s2',12,0],['s7',16,0],['s1',19,0]]];
var DAYNAMES=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
function weekDate(dayIdx,hour,min){
 var now=new Date();var monday=new Date(Date.UTC(now.getUTCFullYear(),now.getUTCMonth(),now.getUTCDate()));
 var dow=(now.getUTCDay()+6)%7;monday.setUTCDate(monday.getUTCDate()-dow+dayIdx);
 monday.setUTCHours(hour,min,0,0);return monday;}
function fmtTime(d,tz){
 try{return new Intl.DateTimeFormat(undefined,{hour:'numeric',minute:'2-digit',timeZone:tz||undefined,timeZoneName:'short'}).format(d)}
 catch(e){return d.toLocaleTimeString()}}
function scheduleHTML(tz){
 var today=(new Date().getDay()+6)%7;
 return '<div class="weekgrid">'+WEEK.map(function(day,di){
  return '<button class="daycol'+(di===today?' today':'')+'" data-go="live" aria-label="'+DAYNAMES[di]+' programmes — go to Live Radio">'+
  (di===today?'<span class="todaytag">Today</span>':'<span class="todaytag" style="color:transparent">.</span>')+
  '<h3>'+DAYNAMES[di]+'</h3>'+
  day.map(function(slot){var s=byId(SHOWS,slot[0]);var d=weekDate(di,slot[1],slot[2]);
   return '<span class="slot" style="display:block"><span class="time">'+esc(fmtTime(d,tz))+'</span><b>'+esc(s.name)+'</b><small>'+esc(s.genre)+' · host to be announced</small></span>'}).join('')+
  '</button>'}).join('')+'</div>';}
function tzSelectHTML(id){
 var zones=['','Africa/Lagos','Europe/London','Europe/Dublin','America/New_York','America/Chicago','America/Los_Angeles','Asia/Dubai','Asia/Kolkata','Asia/Tokyo','Australia/Sydney'];
 return '<div class="filters" style="justify-content:center"><label>Show times in<select id="'+id+'">'+
 zones.map(function(z){return '<option value="'+z+'">'+(z?z.replace(/_/g,' '):'My local time')+'</option>'}).join('')+'</select></label></div>';}
function mapDotsHTML(){
 var blobs=[[.17,.30,.135,.19],[.27,.68,.065,.17],[.50,.56,.085,.21],[.505,.27,.075,.105],[.69,.30,.175,.165],[.745,.53,.045,.09],[.845,.73,.06,.085],[.465,.215,.018,.035],[.60,.42,.05,.07]];
 var cols=72,rows=34,out='';
 for(var r=0;r<rows;r++)for(var c=0;c<cols;c++){
  var x=c/(cols-1),y=r/(rows-1),land=false;
  for(var i=0;i<blobs.length;i++){var b=blobs[i];var dx=(x-b[0])/b[2],dy=(y-b[1])/b[3];
   if(dx*dx+dy*dy<=1){land=true;break}}
  out+='<i class="'+(land?'land':'')+'"></i>';}
 return '<div class="mapdots" style="grid-template-columns:repeat('+cols+',1fr)" aria-hidden="true">'+out+'</div>';}
function hubHTML(){
 var hubs=state.hubRegion==='All'?HUBS:HUBS.filter(function(h){return h.region===state.hubRegion});
 if(state.hubIdx>=hubs.length)state.hubIdx=0;
 var hub=hubs[state.hubIdx];
 var arcs=hubs.map(function(h){
  var mx=(47+h.x)/2,my=Math.min(56,h.y)-14;
  return '<path d="M47,28 Q'+mx+','+(my/2)+' '+h.x+','+(h.y/2)+'" fill="none" stroke="rgba(227,200,120,.45)" stroke-width=".35" stroke-dasharray="1.2 1"/>'}).join('');
 var pins=hubs.map(function(h,i){
  return '<button class="pin'+(i===state.hubIdx?' active':'')+'" style="left:'+h.x+'%;top:'+h.y+'%" data-hub="'+i+'" aria-label="Reading hub: '+esc(h.city)+', '+esc(h.country)+'"></button>'}).join('');
 return '<div class="mapwrap">'+mapDotsHTML()+
 '<svg class="maparcs" viewBox="0 0 100 50" preserveAspectRatio="none" aria-hidden="true">'+arcs+'</svg>'+pins+'</div>'+
 '<div class="hubcard"><p class="eyebrow">'+esc(hub.region)+' · Proposed founding hub</p>'+
 '<h3>'+esc(hub.city)+', '+esc(hub.country)+'</h3><p style="color:#c3cede;line-height:1.65;max-width:640px">'+esc(hub.desc)+'</p>'+
 '<p style="margin:14px 0 4px;color:#9fb0c4">Local time in '+esc(hub.city)+'</p>'+
 '<div class="hubtime" data-hubtime data-tz="'+hub.tz+'">—</div>'+
 '<div class="btnrow" style="margin-top:18px"><button class="btn small ghost" id="hubPrev">← Previous hub</button>'+
 '<button class="btn small ghost" id="hubNext">Next hub →</button>'+
 '<button class="btn small ghost" id="hubPause">'+(state.tourPaused?'Resume tour':'Pause tour')+'</button>'+
 '<button class="btn small gold" data-go="community">Join the Community</button></div></div>';}
function voteHTML(){
 var total=0;VOTE_BOOKS.forEach(function(id){total+=state.votes[id]||0});
 var sorted=VOTE_BOOKS.slice().sort(function(a,b){return (state.votes[b]||0)-(state.votes[a]||0)});
 var max=Math.max(1,state.votes[sorted[0]]||0);
 return '<p style="text-align:center;color:var(--mut);margin-top:-18px;margin-bottom:26px">Voting is open now and closes <strong>31 December 2026</strong>. '+
 (total?total+' vote'+(total===1?'':'s')+' cast so far on this device.':'Be the first to vote on this device.')+' One vote per visitor.</p>'+
 sorted.map(function(id,i){var b=byId(BOOKS,id);var n=state.votes[id]||0;
  return '<div class="vote-row"><div class="vote-rank">'+(i+1)+'</div>'+
  '<img src="'+b.cover+'" alt="Cover of '+esc(b.title)+'">'+
  '<div><h3>'+esc(b.title)+'</h3><p>by '+esc(authorName(b.author))+' · '+esc(b.genre)+'</p>'+
  '<div class="vote-bar"><i style="width:'+Math.round(n/max*100)+'%"></i></div>'+
  '<p>'+(total?n+' vote'+(n===1?'':'s'):'Voting open')+(state.voted===id?' · <strong style="color:var(--burg)">Your vote ✓</strong>':'')+'</p></div>'+
  '<button class="btn small '+(state.voted===id?'light':'gold')+' votebtn" data-vote="'+id+'" '+(state.voted?'disabled':'')+'>'+
  (state.voted===id?'Voted ✓':(state.voted?'Voting closed for you':'Vote'))+'</button></div>'}).join('');}
function viewHome(){
 var nowShow=byId(SHOWS,NOW.show);
 var featured=['b14','b1','b8','b10'].map(function(id){return bookCard(byId(BOOKS,id))}).join('');
 var trending=['b12','b11','b3','b5','b9','b13'].map(function(id){var b=byId(BOOKS,id);
  return '<button data-go="book:'+b.id+'"><img src="'+b.cover+'" alt="Cover of '+esc(b.title)+'"><small><strong>'+esc(b.title)+'</strong><br>'+esc(authorName(b.author))+'</small></button>'}).join('');
 var platforms=['Apple Podcasts','Spotify','Amazon Music','Audible','TuneIn','iHeartRadio','Deezer'];
 var marquee=platforms.concat(platforms).map(function(p){return '<span>Coming soon to <b>'+p+'</b></span>'}).join('');
 app.innerHTML=
 /* 1 hero */
 '<div class="hero"><div class="wrap hero-grid"><div>'+
  '<span class="seasonpill">✦ The December Reading Season</span>'+
  '<p class="eyebrow">DAMGREATBRAND presents</p><h1>Book Radio,<br><em>where great books</em><br>find their voice</h1>'+
  '<p class="tag">Where Authors, Stories &amp; Readers Connect</p>'+
  '<p class="support">Live literary radio, classic readings, author spotlights and book clubs — one warm room for everyone who loves books.</p>'+
  '<div class="btnrow"><button class="btn gold" data-go="live">▶ Listen Live</button>'+
  '<button class="btn ghost" data-go="books">Explore the Classics</button>'+
  '<button class="btn ghost" data-go="get-featured">Get Your Book Featured</button></div></div>'+
  '<div class="heropanel" id="nowcard"><div class="covercollage">'+
  ['b8','b1','b14'].map(function(id){var b=byId(BOOKS,id);return '<img src="'+b.cover+'" alt="Cover of '+esc(b.title)+'">'}).join('')+'</div>'+
  '<span class="livebadge"><i></i>Now Playing</span>'+demoTag()+
  '<h2 style="margin:12px 0 4px;font-size:30px">'+esc(nowShow.name)+'</h2>'+
  '<p style="color:#c3cede;margin:4px 0">Reading from “'+esc(bookTitle(NOW.book))+'” by '+esc(authorName(NOW.guest))+' · host to be announced</p>'+
  '<div class="wave" aria-hidden="true">'+waveHTML(30)+'</div>'+
  '<div class="nowrow"><button class="bigplay" data-toggle-play aria-label="Play or pause live radio">'+(state.playing?'❚❚':'▶')+'</button>'+
  '<div><strong>'+(state.streamUrl?'Live stream connected':'Demo player')+'</strong><p style="color:#9fb0c4;margin:2px 0 0;font-size:15px">'+(state.streamUrl?'Playing your configured stream URL.':'The broadcast stream connects at launch — press play for the demo tone.')+'</p></div></div>'+
  '</div></div></div>'+
 /* 2 step inside */
 '<section class="band white"><div class="wrap"><div class="split"><div>'+
  '<p class="eyebrow" style="color:#8a6a25">Welcome in</p><h2 style="font-size:clamp(32px,4.5vw,48px);margin:0 0 16px">Step inside <em style="color:#8a6a25">Book Radio</em></h2>'+
  '<p style="font-size:19px;line-height:1.75;color:#2c313a">Pull up a chair. On Book Radio, the great public-domain classics are read aloud and argued over with love, living authors are interviewed about the books they are writing now, and readers everywhere meet in book clubs that cross time zones.</p>'+
  '<p style="font-size:19px;line-height:1.75;color:#2c313a">Whether you came to listen, to read along, or to put your own book in front of readers — you are in the right room.</p>'+
  '<div class="btnrow"><button class="btn gold" data-go="shows">Browse Programmes</button><button class="btn light" data-go="community">Meet the Community</button></div></div>'+
  '<div class="nowcard" style="background:var(--navy)"><img src="https://damgreatbrand-book-radio.vercel.app/assets/hero-1.webp" alt="A reader in a sunlit literary studio">'+
  '<p class="eyebrow">This week’s spotlight</p><h2>Classics Spotlight: Pride and Prejudice</h2>'+
  '<p>Elizabeth Bennet, Mr Darcy and the most famous first impressions in literature — read and discussed in our flagship programme.</p>'+
  '<div class="btnrow" style="margin-top:16px"><button class="btn small gold" data-go="live">▶ Listen</button>'+
  '<button class="btn small ghost" data-go="book:b8">View the Book</button></div></div>'+
 '</div></div></section>'+
 /* 3 platforms marquee */
 '<div class="marquee" aria-label="Podcast platforms we are preparing for"><div class="track">'+marquee+'</div></div>'+
 '<p style="text-align:center;color:var(--mut);margin:14px 16px 0;font-size:15px">Podcast-platform distribution is in preparation — these are the platforms we are getting ready for, not current listings.</p>'+
 /* 4 editor's letter */
 '<section class="band ivory"><div class="wrap"><div class="split"><div>'+
  '<div class="monogram" aria-hidden="true">DB</div>'+
  '<p class="eyebrow" style="color:#8a6a25">From the editorial desk</p>'+
  '<h2 style="font-size:clamp(32px,4.5vw,48px);margin:0 0 16px">The Editor’s <em style="color:#8a6a25">Letter</em></h2>'+
  '<p style="font-size:18px;line-height:1.8;color:#2c313a">December is reading season. The year slows, the evenings lengthen, and the books we meant to read all year finally get their hour. That is exactly the hour Book Radio was built for.</p>'+
  '<p style="font-size:18px;line-height:1.8;color:#2c313a">This month our shelf holds fifteen verified public-domain classics — Douglass and Du Bois beside Austen and Alcott — each one free to read in full, each one the seed of a reading, a discussion or a book-club night. And our doors are open to living authors: if you have written a book, we would love to help readers hear it.</p>'+
  '<div class="pullquote">“A great book deserves more than a shelf. It deserves a voice, a room, and readers who talk back.”</div>'+
  '<p style="color:var(--mut)">— The DAMGREATBRAND Editorial Desk, December 2026</p></div>'+
  '<div><div class="panel" style="padding:32px"><h3 style="margin-top:0;font-size:26px">Our shelf, honestly counted</h3>'+
  '<p style="color:var(--mut);line-height:1.7">No inflated audience claims — just what is really here, and growing:</p>'+
  '<div class="statline" style="grid-template-columns:repeat(2,1fr)">'+
  '<div><b>'+BOOKS.length+'</b><span>Classics on the shelf</span></div>'+
  '<div><b>'+AUTHORS.length+'</b><span>Classic authors</span></div>'+
  '<div><b>'+SHOWS.length+'</b><span>Programmes</span></div>'+
  '<div><b>'+EPISODES.length+'</b><span>Reading concepts planned</span></div></div>'+
  '<div class="btnrow" style="margin-top:26px"><button class="btn gold" data-go="books">Browse the Shelf</button>'+
  '<button class="btn light" data-go="about">Our Story</button></div></div></div>'+
 '</div></div></section>'+
 /* 5 editorial promise */
 '<section class="band white"><div class="wrap">'+
  chead('Our standards','The Editorial <em>Promise</em>','Four commitments that govern everything you hear and read on Book Radio.')+
  '<div class="grid4">'+
  [['Verified classics','Every classic on our shelf is confirmed public domain and sourced from Project Gutenberg, with the source linked on each book page.'],
   ['Authors keep their rights','Submitting a book never transfers your rights. You grant us only the permission to feature and discuss your work.'],
   ['Paid features labelled','Sponsored programmes and paid placements are always clearly labelled, so editorial picks stay editorial.'],
   ['Reader-first curation','Programmes are chosen for readers first — great books, honest conversation, no pay-to-praise reviews.']]
  .map(function(x){return '<article class="card"><h3>'+x[0]+'</h3><p>'+x[1]+'</p></article>'}).join('')+
  '</div></div></section>'+
 /* 6 voting */
 '<section class="band ivory"><div class="wrap" style="max-width:860px">'+
  chead('Reader vote · December 2026','Best Classic of the <em>Year</em>','Nine beloved titles from our shelf. Which classic should close the year as Book Radio’s Best Classic of 2026?')+
  '<div id="voteBox">'+voteHTML()+'</div>'+
  '</div></section>'+
 /* 7 author spotlight + spotify */
 '<section class="band navy"><div class="wrap"><div class="split"><div>'+
  '<p class="eyebrow">Author spotlight session</p>'+
  '<h2 style="font-size:clamp(32px,4.5vw,48px);margin:0 0 16px">Spotlight: <em style="color:var(--gold2)">Frederick Douglass</em></h2>'+
  '<p style="color:#c3cede;font-size:18px;line-height:1.75">Our spotlight sessions celebrate a classic author through their work: readings from the <em>Narrative of the Life of Frederick Douglass</em>, the story of a man who taught himself to read on the road to freedom, and listener discussion.</p>'+
  '<div class="btnrow"><button class="btn gold" data-go="author:a1">Meet the Author</button>'+
  '<button class="btn ghost" data-go="book:b1">Read the Narrative</button></div></div>'+
  '<div class="hubcard" style="margin-top:0"><p class="eyebrow">Listen on Spotify</p>'+
  '<h3>Book Radio on Spotify</h3><p style="color:#c3cede;line-height:1.65">Our Spotify show page is in preparation. When distribution opens, every programme will publish there as a podcast — follow along from launch day.</p>'+
  '<p><span class="status warn">Integration pending — not yet live on Spotify</span></p>'+
  '<div class="btnrow"><button class="btn small gold" data-go="episodes">Browse Episode Concepts</button>'+
  '<button class="btn small ghost" data-go="live">Listen Here Instead</button></div></div>'+
 '</div></div></section>'+
 /* 8 global network */
 '<section class="band navy" style="padding-top:0"><div class="wrap">'+
  chead('A global reading network','Reading hubs, <em>worldwide</em>','Our proposed founding reading hubs — the cities we are building clubs in, from Lagos and Osogbo to London and New York. Tap a pin or take the tour.')+
  '<div class="regionpills" id="regionPills">'+['All','Africa','Europe','North America'].map(function(r){
   return '<button data-region="'+r+'" class="'+(state.hubRegion===r?'active':'')+'">'+r+'</button>'}).join('')+'</div>'+
  '<div id="hubBox">'+hubHTML()+'</div>'+
  '<div class="statline"><div><b>'+HUBS.length+'</b><span>Proposed founding hubs</span></div>'+
  '<div><b>3</b><span>Regions</span></div><div><b>'+CLUBS.length+'</b><span>Book clubs</span></div>'+
  '<div><b>'+BOOKS.length+'</b><span>Classics shared</span></div></div>'+
 '</div></section>'+
 /* 9 featured this month */
 '<section class="band white"><div class="wrap">'+
  chead('December 2026','Featured <em>This Month</em>','Four classics our editors are reading, discussing and recommending this December — every one free to read in full.')+
  '<div class="grid4">'+featured+'</div>'+
  '<h3 style="text-align:center;margin:44px 0 4px;font-size:26px">Also on readers’ shelves</h3>'+
  '<div class="trendrow">'+trending+'</div>'+
 '</div></section>'+
 /* 10 book of week / month */
 '<section class="band ivory"><div class="wrap">'+
  chead('Editorial picks','Book of the Week &amp; <em>Book of the Month</em>','Chosen by the DAMGREATBRAND editorial desk from our verified classics shelf.')+
  spreadHTML('b14','Book of the Week · December 2026','Little Women','Meg, Jo, Beth and Amy — sisterhood for the season',
   'December belongs to the March sisters. Alcott’s story of four girls growing into themselves — Jo’s writing ambitions, Amy’s art, Beth’s quiet music, Meg’s first love — is the warmest read on our shelf, and our March Family Readers club is discussing Part One this month.',
   'Our desk’s pick for the week before Christmas: read the first chapters aloud with someone you love. — Editorial Desk',false)+
  '<div style="height:56px"></div>'+
  spreadHTML('b1','Book of the Month · December 2026','Narrative of the Life of Frederick Douglass','The book that fought slavery',
   'Our December Book of the Month is Douglass’s 1845 Narrative — short, searing and unforgettable. In a season of reflection, his account of learning to read, resisting cruelty and escaping to freedom reminds us what books can do in a life.',
   'The most important short book on our shelf. Every reader should meet Douglass in his own words. — Editorial Desk',true)+
 '</div></section>'+
 /* 11 weekly schedule */
 '<section class="band white"><div class="wrap">'+
  chead('Weekly programming','This Week on <em>Book Radio</em>','Our proposed weekly schedule — three programmes a day, seven days a week. Times convert to your timezone; tap any day to go to Live Radio.')+
  tzSelectHTML('homeTz')+'<div id="homeSched">'+scheduleHTML('')+'</div>'+
  '<p style="text-align:center;color:var(--mut);margin-top:20px">Proposed schedule — confirmed broadcast dates and hosts will be announced. <button class="linkbtn" data-go="schedule">Full schedule →</button></p>'+
 '</div></section>'+
 /* 12 recent spotlights */
 '<section class="band ivory"><div class="wrap">'+
  chead('Author spotlights','Recent <em>Spotlights</em>','The ten classic authors on our shelf, celebrated through readings and discussions of their work.')+
  '<div class="spotgrid">'+AUTHORS.map(function(a){
   return '<article class="spotcard"><div class="avatar" style="background:'+a.color+'" aria-hidden="true">'+initials(a.name)+'</div>'+
   '<p class="kicker">'+esc(a.years)+'</p><h3 style="margin:6px 0">'+esc(a.name)+'</h3><p style="color:var(--mut);margin:4px 0">'+esc(a.genres.join(' · '))+'</p>'+
   '<div class="foot" style="justify-content:center;display:flex;gap:8px;margin-top:14px;flex-wrap:wrap"><button class="btn small gold" data-go="author:'+a.id+'">Spotlight</button>'+
   '<button class="btn small light" data-follow="'+a.id+'">'+(state.follows[a.id]?'Following ✓':'Follow')+'</button></div></article>'}).join('')+
  '</div></div></section>'+
 /* 13 author benefits + badge */
 '<section class="band navy"><div class="wrap"><div class="split"><div>'+
  '<p class="eyebrow">For authors</p><h2 style="font-size:clamp(32px,4.5vw,48px);margin:0 0 16px">What featured authors <em style="color:var(--gold2)">receive</em></h2>'+
  '<ul style="color:#c3cede;line-height:2.1;font-size:18px;padding-left:22px">'+
  ['A flagship interview or spotlight session about your book','A permanent author profile in our directory','Your book featured to our book clubs and reading hubs','Newsletter and programme-note promotion','A shareable “As Featured on” badge for your own channels','Clear labelling of any paid placement — your credibility protected']
  .map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>'+
  '<div class="btnrow"><button class="btn gold" data-go="get-featured">Get Your Book Featured</button>'+
  '<button class="btn ghost" data-go="author-services">Author Services</button></div></div>'+
  '<div style="text-align:center"><div class="badge-mock"><span aria-hidden="true">✦</span><span>As Featured on<br><b>DAMGREATBRAND Book Radio</b></span></div>'+
  '<p style="color:#9fb0c4;line-height:1.65;max-width:420px;margin:20px auto 0">The badge featured authors can display on their websites, books and social profiles once their feature is published.</p></div>'+
 '</div></div></section>'+
 /* 14 expectations + reviews */
 '<section class="band white"><div class="wrap">'+
  chead('In authors’ own words','What authors can <em>expect</em>','We are a young network and we will not invent testimonials. Here is exactly what working with us looks like — and the first reviews will be yours.')+
  '<div class="grid3" style="margin-bottom:36px">'+
  [['An honest review process','Every submission is read by our editorial team. You will know where your book stands: Submitted, Under Review, Approved, Scheduled, Published.'],
   ['A prepared host','Interviews are researched in advance — your book read, your themes understood, your best stories drawn out.'],
   ['Promotion with integrity','Features are promoted to our clubs, hubs and newsletter. Paid placements are labelled; praise is never for sale.']]
  .map(function(x){return '<article class="card"><h3>'+x[0]+'</h3><p>'+x[1]+'</p></article>'}).join('')+'</div>'+
  '<div class="grid2" style="align-items:start"><div class="panel"><h3 style="margin-top:0;font-size:26px">Rate Your Experience</h3>'+
  '<form id="reviewForm" novalidate><div class="stars" id="starRow" role="radiogroup" aria-label="Your rating">'+
  [1,2,3,4,5].map(function(n){return '<button type="button" data-star="'+n+'" aria-label="'+n+' star'+(n>1?'s':'')+'">★</button>'}).join('')+'</div>'+
  '<label class="field" style="margin:14px 0"><span>Your name *</span><input type="text" name="rname" placeholder="Full name"></label>'+
  '<label class="field"><span>Your review *</span><textarea name="rtext" placeholder="How was your experience with Book Radio?"></textarea></label>'+
  '<p class="formerr" id="reviewErr" role="alert"></p>'+
  '<button class="btn gold" type="submit">Submit Review</button>'+
  '<p style="color:var(--mut);font-size:14px">Reviews are moderated before publication. Yours is recorded in this page for now and joins the queue.</p>'+
  '<p class="formmsg" id="reviewMsg" role="status"></p></form></div>'+
  '<div class="panel"><h3 style="margin-top:0;font-size:26px">Reader Reviews</h3><div id="reviewList">'+reviewsHTML()+'</div></div></div>'+
 '</div></section>'+
 /* 15 team */
 '<section class="band ivory"><div class="wrap">'+
  chead('The people behind the programmes','Meet the <em>Team</em>','The roles that run Book Radio. Names will be announced as each appointment is confirmed — no invented faces, ever.')+
  '<div class="teamgrid">'+
  [['Literary Community Lead','Builds and cares for our reading hubs and book clubs.'],
   ['Programs Lead','Shapes the weekly schedule and flagship formats.'],
   ['Reader Relations','Looks after listeners, members and reader feedback.'],
   ['Book Discussion Lead','Hosts our deepest book conversations and club nights.'],
   ['Radio Book Club Host','The voice of Book Club Live, Sundays on air.'],
   ['Editorial & Media Relations','Runs features, the magazine and press relationships.']]
  .map(function(x){return '<article class="card" style="text-align:center"><div class="avatar" style="background:var(--navy);margin:0 auto 12px" aria-hidden="true">?</div>'+
   '<h3>'+x[0]+'</h3><p class="kicker">Name to be announced</p><p>'+x[1]+'</p></article>'}).join('')+'</div>'+
  '<p style="text-align:center;margin-top:30px"><button class="btn gold" data-go="contact:partnerships">Join the Team</button></p>'+
 '</div></section>'+
 /* 16 upcoming event */
 '<section class="band white"><div class="wrap"><div class="split"><div>'+
  '<p class="eyebrow" style="color:#8a6a25">Upcoming author event</p>'+
  '<h2 style="font-size:clamp(32px,4.5vw,46px);margin:0 0 14px">Next Reading Session: <em style="color:#8a6a25">Little Women</em></h2>'+
  '<p style="font-size:18px;line-height:1.75;color:#2c313a">Our next live reading session gathers the March Family Readers around Alcott’s beloved novel — readings, discussion and audience questions.</p>'+
  '<p><span class="status warn">Date to be announced</span></p>'+
  '<p style="color:var(--mut);line-height:1.65">Register your interest and we will remind you the moment the date is confirmed. No fake countdowns — just a promise to write first.</p></div>'+
  '<div class="panel"><h3 style="margin-top:0;font-size:26px">Register Interest</h3>'+
  '<form id="eventForm" novalidate><label class="field" style="margin-bottom:14px"><span>Your name *</span><input type="text" name="ename" placeholder="Full name"></label>'+
  '<label class="field"><span>Email *</span><input type="email" name="eemail" placeholder="you@example.com"></label>'+
  '<p class="formerr" id="eventErr" role="alert"></p>'+
  '<button class="btn gold" type="submit">Remind Me</button><p class="formmsg" id="eventMsg" role="status"></p></form></div>'+
 '</div></div></section>'+
 /* 17 past sessions */
 '<section class="band ivory"><div class="wrap">'+
  chead('From the archive','Past Sessions &amp; <em>Programme Concepts</em>','Sessions we have planned and piloted around the classics. Attended one? Leave a review — the first honest words will be yours.')+
  '<div class="grid3">'+EVENTS.slice(0,3).map(function(ev){
   return '<article class="card"><p class="kicker">'+esc(ev.type)+'</p><h3>'+esc(ev.title)+'</h3><p>'+esc(ev.desc)+'</p>'+
   '<div id="past-'+ev.id+'">'+pastReviewsHTML(ev.id)+'</div>'+
   '<div class="foot"><button class="btn small light" data-past-toggle="'+ev.id+'">Write a Review</button>'+
   '<button class="btn small gold" data-go="book:'+ev.book+'">View Book</button></div>'+
   '<form data-past-form="'+ev.id+'" hidden novalidate style="margin-top:14px">'+
   '<label class="field" style="margin-bottom:10px"><span>Your name *</span><input type="text" name="pname" placeholder="Full name"></label>'+
   '<label class="field"><span>Your review *</span><textarea name="ptext" placeholder="What did you think of the session?"></textarea></label>'+
   '<p class="formerr" role="alert"></p><button class="btn small gold" type="submit">Submit Review</button></form></article>'}).join('')+
  '</div></div></section>'+
 /* 18 payments */
 '<section class="band white"><div class="wrap">'+
  chead('Membership payments','Payment methods we are <em>preparing</em>','When paid membership opens, checkout will run through trusted providers. Nothing is charged today.')+
  '<div class="grid3">'+
  [['Stripe','Cards and wallets for international members.'],['Paystack','Cards, bank transfer and USSD for Nigerian and African members.'],['Bank Transfer','Direct transfer for publisher and partnership invoices.']]
  .map(function(x){return '<article class="card" style="text-align:center"><h3 style="font-size:28px">'+x[0]+'</h3><p>'+x[1]+'</p>'+
   '<p><span class="status warn">Integration pending</span></p></article>'}).join('')+'</div>'+
  '<p style="text-align:center;margin-top:28px"><button class="btn gold" data-go="membership">Compare Membership Plans</button></p>'+
 '</div></section>'+
 /* 19 newsletter */
 '<section class="band navy"><div class="wrap" style="max-width:820px">'+
  chead('The Sunday Reading Letter','One letter, <em>every Sunday</em>','New classics on the shelf, the week’s programmes, book-club picks and author features — a calm letter for readers.')+
  '<div class="panel" style="color:var(--ink)">'+newsForm('home')+
  '<ul class="checklist" style="margin-top:18px"><li>One email a week — never more</li><li>Unsubscribe in one click, any time</li><li>Your address is never sold or shared</li></ul></div>'+
 '</div></section>';
 bindHome();
}
function spreadHTML(bookId,eyebrow,title,sub,body,quote,flip){
 var b=byId(BOOKS,bookId);
 var img='<div><img class="bigcover" src="'+b.cover+'" alt="Cover of '+esc(b.title)+' (Project Gutenberg)"></div>';
 var txt='<div><p class="eyebrow" style="color:#8a6a25">'+eyebrow+'</p><h3>'+esc(title)+'</h3>'+
 '<p class="sub">'+esc(sub)+'</p><p style="font-size:18px;line-height:1.75;color:#2c313a">'+esc(body)+'</p>'+
 '<div class="pullquote" style="font-size:22px">“'+esc(quote)+'”</div>'+
 '<div class="btnrow"><a class="btn gold" href="'+b.read+'" target="_blank" rel="noopener">Read on Project Gutenberg ↗</a>'+
 '<button class="btn light" data-go="book:'+b.id+'">View Book</button></div></div>';
 return '<div class="spread'+(flip?' flip':'')+'">'+(flip?txt+img:img+txt)+'</div>';}
function reviewsHTML(){
 if(!state.reviews.length)return '<div class="empty"><p style="margin:0">No reader reviews yet — yours could be the first honest words here.</p></div>';
 return state.reviews.map(function(r){
  return '<div class="schedrow" style="display:block"><strong>'+esc(r.name)+'</strong> <span style="color:var(--gold)" aria-label="'+r.stars+' out of 5 stars">'+
  '★★★★★'.slice(0,r.stars)+'</span><p style="color:var(--mut);margin:6px 0 0;line-height:1.6">'+esc(r.text)+'</p>'+
  '<small style="color:var(--mut)">Awaiting moderation</small></div>'}).join('');}
function pastReviewsHTML(id){
 var list=state.pastReviews[id]||[];
 if(!list.length)return '<p style="color:var(--mut);font-size:15px">No attendee reviews yet.</p>';
 return list.map(function(r){return '<p style="color:var(--mut);line-height:1.6"><strong style="color:var(--ink)">'+esc(r.name)+':</strong> '+esc(r.text)+' <small>(awaiting moderation)</small></p>'}).join('');}
function bindHome(){
 document.querySelectorAll('[data-vote]').forEach(function(btn){btn.onclick=function(){
  if(state.voted)return;state.voted=btn.dataset.vote;
  state.votes[state.voted]=(state.votes[state.voted]||0)+1;
  document.getElementById('voteBox').innerHTML=voteHTML();bindVote();
  toast('Vote cast for “'+bookTitle(state.voted)+'” — thank you!');};});
 function bindVote(){document.querySelectorAll('[data-vote]').forEach(function(b){b.onclick=function(){}})}
 var tz=document.getElementById('homeTz');
 if(tz)tz.onchange=function(){document.getElementById('homeSched').innerHTML=scheduleHTML(tz.value);
  toast('Schedule shown in '+(tz.value?tz.value.replace(/_/g,' '):'your local time'));};
 bindHubs();startHubTour();
 var stars=0;
 document.querySelectorAll('#starRow button').forEach(function(b){b.onclick=function(){
  stars=parseInt(b.dataset.star,10);
  document.querySelectorAll('#starRow button').forEach(function(x){
   x.classList.toggle('on',parseInt(x.dataset.star,10)<=stars)});};});
 var rf=document.getElementById('reviewForm');
 if(rf)rf.onsubmit=function(e){e.preventDefault();var err=document.getElementById('reviewErr');
  var name=rf.rname.value.trim(),text=rf.rtext.value.trim();
  if(!stars){err.textContent='Please choose a star rating.';return}
  if(!name||!text){err.textContent='Please add your name and your review.';return}
  err.textContent='';state.reviews.unshift({name:name,text:text,stars:stars});
  document.getElementById('reviewList').innerHTML=reviewsHTML();
  document.getElementById('reviewMsg').textContent='Thank you, '+name+'. Your review is in the moderation queue.';
  rf.reset();stars=0;document.querySelectorAll('#starRow button').forEach(function(x){x.classList.remove('on')});
  toast('Review submitted for moderation');};
 var ef=document.getElementById('eventForm');
 if(ef)ef.onsubmit=function(e){e.preventDefault();var err=document.getElementById('eventErr');
  if(!ef.ename.value.trim()){err.textContent='Please add your name.';return}
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(ef.eemail.value)){err.textContent='Please enter a valid email address.';return}
  err.textContent='';state.reminders.ev5=true;
  document.getElementById('eventMsg').textContent='You are on the list, '+ef.ename.value.trim()+'. We will email '+ef.eemail.value+' when the date is announced.';
  toast('Interest registered — we will remind you');};
 document.querySelectorAll('[data-past-toggle]').forEach(function(b){b.onclick=function(){
  var f=document.querySelector('[data-past-form="'+b.dataset.pastToggle+'"]');
  f.hidden=!f.hidden;if(!f.hidden)f.pname.focus();};});
 document.querySelectorAll('[data-past-form]').forEach(function(f){f.onsubmit=function(e){
  e.preventDefault();var err=f.querySelector('.formerr');
  var name=f.pname.value.trim(),text=f.ptext.value.trim();
  if(!name||!text){err.textContent='Please add your name and review.';return}
  var id=f.dataset.pastForm;
  if(!state.pastReviews[id])state.pastReviews[id]=[];
  state.pastReviews[id].unshift({name:name,text:text});
  document.getElementById('past-'+id).innerHTML=pastReviewsHTML(id);
  f.reset();f.hidden=true;toast('Review submitted for moderation');};});
}
function bindHubs(){
 document.querySelectorAll('#regionPills button').forEach(function(b){b.onclick=function(){
  state.hubRegion=b.dataset.region;state.hubIdx=0;
  document.querySelectorAll('#regionPills button').forEach(function(x){
   x.classList.toggle('active',x.dataset.region===state.hubRegion)});
  refreshHub();};});
 refreshHubButtons();updateHubTimes();
}
function refreshHub(){
 var box=document.getElementById('hubBox');if(!box)return;
 box.innerHTML=hubHTML();refreshHubButtons();updateHubTimes();}
function refreshHubButtons(){
 document.querySelectorAll('[data-hub]').forEach(function(p){p.onclick=function(){
  state.hubIdx=parseInt(p.dataset.hub,10);refreshHub();};});
 var prev=document.getElementById('hubPrev'),next=document.getElementById('hubNext'),pause=document.getElementById('hubPause');
 function count(){return state.hubRegion==='All'?HUBS.length:HUBS.filter(function(h){return h.region===state.hubRegion}).length}
 if(prev)prev.onclick=function(){state.hubIdx=(state.hubIdx-1+count())%count();refreshHub();};
 if(next)next.onclick=function(){state.hubIdx=(state.hubIdx+1)%count();refreshHub();};
 if(pause)pause.onclick=function(){state.tourPaused=!state.tourPaused;refreshHub();
  toast(state.tourPaused?'Hub tour paused':'Hub tour resumed');};
}
function updateHubTimes(){
 document.querySelectorAll('[data-hubtime]').forEach(function(el){
  try{el.textContent=new Intl.DateTimeFormat(undefined,{hour:'numeric',minute:'2-digit',second:'2-digit',timeZone:el.dataset.tz,timeZoneName:'short'}).format(new Date())}
  catch(e){el.textContent=new Date().toLocaleTimeString()}});}
var hubTimer=null;
function startHubTour(){
 clearInterval(hubTimer);
 hubTimer=setInterval(function(){
  if(state.route!=='home'||state.tourPaused)return;
  var count=state.hubRegion==='All'?HUBS.length:HUBS.filter(function(h){return h.region===state.hubRegion}).length;
  state.hubIdx=(state.hubIdx+1)%count;refreshHub();},6000);}
function planCard(p){
 return '<article class="card plan'+(p.featured?' featured':'')+'"><p class="kicker">'+p.name+(p.featured?' · Most popular':'')+'</p>'+
 '<div class="price">'+p.price+'</div><p>'+p.per+'</p><ul>'+p.feats.map(function(f){return '<li>'+f+'</li>'}).join('')+'</ul>'+
 '<div class="foot"><button class="btn small '+(state.plan===p.id?'light':'gold')+'" data-plan="'+p.id+'">'+(state.plan===p.id?'Current plan ✓':'Choose '+p.name)+'</button></div></article>';}

/* ================= LIVE RADIO / VIDEO ================= */
function nowPlayingPanel(){
 var s=byId(SHOWS,NOW.show);
 return '<div class="nowcard" style="background:var(--navy)"><img src="https://damgreatbrand-book-radio.vercel.app/assets/hero-2.webp" alt="Authors talking in a studio café setting">'+
 '<span class="livebadge"><i></i>On Air Now</span>'+demoTag()+'<h2>'+esc(s.name)+'</h2>'+
 '<dl class="kv" style="color:#d6dde8"><dt style="color:#8fa2ba">Host</dt><dd>Host to be announced</dd>'+
 '<dt style="color:#8fa2ba">Featured author</dt><dd>'+esc(authorName(NOW.guest))+'</dd>'+
 '<dt style="color:#8fa2ba">Book</dt><dd>“'+esc(bookTitle(NOW.book))+'”</dd>'+
 '<dt style="color:#8fa2ba">Genre</dt><dd>'+esc(s.genre)+'</dd>'+
 '<dt style="color:#8fa2ba">Schedule</dt><dd>'+esc(s.slot)+'</dd>'+
 '<dt style="color:#8fa2ba">Status</dt><dd>Demo player — broadcast stream connects at launch</dd></dl>'+
 '<div class="wave" aria-hidden="true">'+waveHTML(30)+'</div>'+
 '<div class="nowrow"><button class="bigplay" data-toggle-play aria-label="Play or pause live radio">'+(state.playing?'❚❚':'▶')+'</button>'+
 '<p style="margin:0">'+(state.streamUrl?'Connected to your configured stream.':'<strong>Demo mode:</strong> no broadcast stream is connected yet. Add an HLS/Icecast URL in Admin → Integrations to go truly live.')+'</p></div></div>';}
function viewLive(){
 app.innerHTML=pagehero('Live Radio','Listen Live','The Book Radio stream — author interviews, readings and literary conversation, around the clock.')+
 '<div class="wrap"><div class="tabs"><button class="active">Live Radio</button><button data-go="live-video">Live Video</button><button data-go="schedule">Schedule</button></div>'+
 '<div class="grid2" style="align-items:start"><div>'+nowPlayingPanel()+'</div><div>'+
 '<div class="panel"><h2>Coming Up — Dates to Be Announced</h2>'+EVENTS.slice(0,3).map(function(ev){
   return '<div class="schedrow"><div><strong>'+esc(ev.title)+'</strong><br><small style="color:var(--mut)">'+esc(ev.type)+' · date to be announced</small></div>'+
   '<button class="btn small light" data-remind="'+ev.id+'">'+(state.reminders[ev.id]?'Interest registered ✓':'Register Interest')+'</button></div>'}).join('')+'</div>'+
 '<div class="panel"><h2>Stream Status</h2><p><span class="status '+(state.streamUrl?'ok':'warn')+'">'+(state.streamUrl?'Stream URL configured':'Demo mode — no stream connected')+'</span></p>'+
 '<p style="color:var(--mut);line-height:1.6">Production setup: broadcast source → streaming server (HLS / Icecast, RTMP/SRT ingest) → transcoding → CDN → this player, with an automatic backup-stream failover and health monitoring. Exact credentials needed are listed in Admin → Integrations.</p>'+
 '<button class="btn small" data-go="admin">Open Admin Integrations</button></div>'+
 '</div></div></div>';
}
function viewLiveVideo(){
 app.innerHTML=pagehero('Live Video','Watch Live','Author interviews, book launches, panels and readings — streamed live with audience chat.')+
 '<div class="wrap"><div class="tabs"><button data-go="live">Live Radio</button><button class="active">Live Video</button><button data-go="events">Events</button></div>'+
 '<div class="grid2" style="align-items:start"><div>'+
 '<div class="videoarea"><img src="https://damgreatbrand-book-radio.vercel.app/assets/hero-1.webp" alt="Live author interview set">'+
 '<div class="videocap"><span class="livebadge"><i></i>Live</span>'+demoTag()+
 '<h2>Classics Spotlight: Pride and Prejudice</h2><p>Host to be announced · Jane Austen · demo player</p>'+
 '<button class="btn gold" data-toggle-play>'+(state.playing?'❚❚ Pause Audio':'▶ Play Audio')+'</button></div></div>'+
 '<div class="notice" style="margin-top:18px"><strong>Video provider needed.</strong> This player area is integration-ready for an adaptive-bitrate provider (e.g. Mux, Cloudflare Stream, Amazon IVS) or self-managed HLS. Add the playback URL and keys in Admin → Integrations — no fake broadcast is shown.</div>'+
 '<div class="panel"><h2>About this broadcast</h2><p style="color:var(--mut);line-height:1.65">A reading and discussion of Jane Austen’s “Pride and Prejudice” — Elizabeth Bennet, Mr Darcy and the most famous first impressions in literature. Audience questions are taken from chat in the final segment.</p>'+
 '<div class="reactrow" id="reactions">'+Object.keys(state.reactions).map(function(r){return '<button data-react="'+r+'" aria-label="React '+r+'">'+r+' '+state.reactions[r]+'</button>'}).join('')+'</div></div>'+
 '</div><div class="panel chat"><h2>Live Chat</h2>'+
 '<div class="chatlog" id="chatlog">'+(state.chat.length?state.chat.map(chatMsg).join(''):'<div class="empty"><p style="margin:0">No messages yet — say hello.</p></div>')+'</div>'+
 '<form class="chatform" id="chatform"><input type="text" id="chatinput" placeholder="Join the conversation…" aria-label="Chat message" maxlength="240" '+(state.chatMuted?'disabled':'')+'>'+
 '<button class="btn gold" type="submit">Send</button></form>'+
 '<p style="color:var(--mut);font-size:14px">Demo chat: messages post locally in this page. Production chat adds accounts, moderation (delete / mute / ban / slow mode), anti-spam and reporting — see Admin → Integrations.</p>'+
 '<button class="btn small light" id="muteToggle">'+(state.chatMuted?'Unmute chat (moderator demo)':'Mute chat (moderator demo)')+'</button>'+
 '</div></div></div>';
 var form=document.getElementById('chatform');
 form.onsubmit=function(e){e.preventDefault();var inp=document.getElementById('chatinput');var v=inp.value.trim();if(!v)return;
  state.chat.push({name:state.user?state.user.name:'Guest reader',text:v,when:'now'});
  document.getElementById('chatlog').innerHTML=state.chat.map(chatMsg).join('');
  var log=document.getElementById('chatlog');log.scrollTop=log.scrollHeight;inp.value='';};
 document.getElementById('muteToggle').onclick=function(){state.chatMuted=!state.chatMuted;viewLiveVideo();toast(state.chatMuted?'Chat muted (moderator demo)':'Chat unmuted');};
}
function chatMsg(m){return '<div class="chatmsg"><b>'+esc(m.name)+'</b> <small>'+esc(m.when)+'</small><p>'+esc(m.text)+'</p></div>'}

/* ================= SHOWS / SCHEDULE ================= */
function viewShows(){
 app.innerHTML=pagehero('Shows','Radio Programs','Eight flagship programs across classic readings, discussion, poetry and book clubs. Hosts to be announced.')+
 '<div class="wrap"><div class="grid4">'+SHOWS.map(showCard).join('')+'</div>'+
 '<div class="panel" style="margin-top:24px"><h2>More from the network</h2><p style="color:var(--mut);line-height:1.65">Also in development: The Morning Table, Writers’ Room, Children’s Story Hour, Global Author Hour and The Publishing Desk. Hosts manage their programs from the Host Dashboard.</p><button class="btn small" data-go="host-dash">Open Host Dashboard</button></div></div>';
}
function viewShow(id){
 var s=byId(SHOWS,id)||SHOWS[0];var host=byId(HOSTS,s.host);
 var eps=EPISODES.filter(function(e){return e.show===s.id});
 app.innerHTML=pagehero('Show · '+esc(s.genre),esc(s.name),esc(s.desc))+
 '<div class="wrap"><div class="detail"><div><img class="ph" src="https://damgreatbrand-book-radio.vercel.app/assets/hero-2.webp" alt="'+esc(s.name)+' studio artwork">'+
 '<div class="panel" style="margin-top:18px"><h2>Host</h2><div class="avatar" style="background:var(--navy)" aria-hidden="true">?</div><h3 style="margin:4px 0">Host to be announced</h3><p style="color:var(--mut)">'+esc(host.role)+'</p><p style="color:var(--mut);line-height:1.6">'+esc(host.bio)+'</p></div></div>'+
 '<div><dl class="kv"><dt>Schedule</dt><dd>'+esc(s.slot)+'</dd><dt>Genre</dt><dd>'+esc(s.genre)+'</dd><dt>Status</dt><dd><span class="status warn">Programme format — schedule to be announced</span></dd></dl>'+
 '<div class="btnrow"><button class="btn gold" data-go="live">▶ Listen Live</button>'+
 '<button class="btn light" data-follow-show="'+s.id+'">'+(state.follows[s.id]?'Following ✓':'Follow Show')+'</button>'+
 '<button class="btn light" data-go="schedule">Full Schedule</button></div>'+
 '<h2 style="margin:30px 0 16px">Planned Episodes</h2>'+(eps.length?'<div class="grid2">'+eps.map(episodeCard).join('')+'</div>':'<div class="empty">No episodes published yet for this show.</div>')+
 '<div class="panel" style="margin-top:22px"><h2>Podcast feed</h2><p style="color:var(--mut);line-height:1.65">Every show can publish as a podcast with RSS, episode pages, show notes and transcripts. The feed URL is generated once the media backend is connected (Admin → Integrations).</p></div>'+
 '</div></div></div>';
}
function viewSchedule(){
 app.innerHTML=pagehero('Schedule','Weekly Programming','Our proposed weekly schedule — three programmes a day, seven days a week, converted to your timezone. Today is highlighted; tap any day to go to Live Radio.')+
 '<div class="wrap">'+tzSelectHTML('schedTz')+'<div id="schedBox">'+scheduleHTML('')+'</div>'+
 '<div class="notice" style="margin-top:24px"><strong>Proposed schedule.</strong> Confirmed broadcast dates and hosts will be announced. Production scheduling supports recurrence, priorities, conflict detection, backup programming and automatic transitions, preserving the station master timezone while displaying local times.</div>'+
 '<div class="panel"><h2>Coming Up — Dates to Be Announced</h2>'+EVENTS.map(function(ev){
   return '<div class="schedrow"><div><strong>'+esc(ev.title)+'</strong><br><small style="color:var(--mut)">'+esc(ev.type)+' · date to be announced</small></div>'+
   '<button class="btn small light" data-remind="'+ev.id+'">'+(state.reminders[ev.id]?'Interest registered ✓':'Register Interest')+'</button></div>'}).join('')+'</div></div>';
 document.getElementById('schedTz').onchange=function(e){
  document.getElementById('schedBox').innerHTML=scheduleHTML(e.target.value);
  toast('Schedule shown in '+(e.target.value?e.target.value.replace(/_/g,' '):'your local time'));};}
function schedRow(s,d,tz){
 return '<div class="schedrow"><span class="when">'+esc(fmtWhen(d,tz))+'</span>'+
 '<div style="flex:1;min-width:200px"><strong>'+esc(s.name)+'</strong><br><small style="color:var(--mut)">Host to be announced · '+esc(s.genre)+'</small></div>'+
 '<span class="countdown" data-countdown="'+d.getTime()+'">'+fmtCountdown(d-Date.now())+'</span>'+
 '<button class="btn small light" data-go="show:'+s.id+'">View</button></div>';}

/* ================= AUTHORS / BOOKS ================= */
function uniq(list){var o=[];list.forEach(function(x){if(o.indexOf(x)<0)o.push(x)});return o}
function viewAuthors(){
 var genres=uniq(AUTHORS.reduce(function(a,x){return a.concat(x.genres)},[]));
 var countries=uniq(AUTHORS.map(function(a){return a.country}));
 var langs=uniq(AUTHORS.map(function(a){return a.lang}));
 app.innerHTML=pagehero('Authors','Author Directory','Ten great public-domain authors, sourced from Project Gutenberg — follow them for readings, discussions and book-club sessions.')+
 '<div class="wrap"><div class="filters">'+
 '<label>Genre<select id="fGenre"><option value="">All genres</option>'+genres.map(function(g){return '<option>'+g+'</option>'}).join('')+'</select></label>'+
 '<label>Country<select id="fCountry"><option value="">All countries</option>'+countries.map(function(g){return '<option>'+g+'</option>'}).join('')+'</select></label>'+
 '<label>Language<select id="fLang"><option value="">All languages</option>'+langs.map(function(g){return '<option>'+g+'</option>'}).join('')+'</select></label>'+
 '<label>Sort<select id="fSort"><option value="name">Name</option><option value="born">Earliest born</option></select></label></div>'+
 '<p class="srcnote">Author details and book records are sourced from <a href="https://www.gutenberg.org" target="_blank" rel="noopener">Project Gutenberg</a> and cross-checked with <a href="https://openlibrary.org" target="_blank" rel="noopener">Open Library</a>. Portraits are shown as elegant initial monograms rather than unverified photographs.</p>'
 '<div class="grid4" id="authorGrid"></div></div>';
 function render(){
  var g=document.getElementById('fGenre').value,c=document.getElementById('fCountry').value,l=document.getElementById('fLang').value,sort=document.getElementById('fSort').value;
  var list=AUTHORS.filter(function(a){return (!g||a.genres.indexOf(g)>=0)&&(!c||a.country===c)&&(!l||a.lang===l)});
  if(sort==='name')list=list.slice().sort(function(x,y){return x.name.localeCompare(y.name)});
  if(sort==='born')list=list.slice().sort(function(x,y){return x.born-y.born});
  document.getElementById('authorGrid').innerHTML=list.length?list.map(authorCard).join(''):'<div class="empty">No authors match those filters yet. Try widening your search.</div>';
 }
 ['fGenre','fCountry','fLang','fSort'].forEach(function(id){document.getElementById(id).onchange=render});
 render();
}
function viewAuthor(id){
 var a=byId(AUTHORS,id)||AUTHORS[0];
 var books=BOOKS.filter(function(b){return b.author===a.id});
 var eps=EPISODES.filter(function(e){return e.guest===a.id});
 var evs=EVENTS.filter(function(e){return e.guest===a.id});
 app.innerHTML=pagehero('Author · '+esc(a.years),esc(a.name),esc(a.genres.join(' · '))+' · '+esc(a.country)+' · Wrote in '+esc(a.lang))+
 '<div class="wrap"><div class="detail"><div><div class="panel"><div class="avatar" style="background:'+a.color+';width:96px;height:96px;font-size:34px">'+initials(a.name)+'</div>'+
 '<p style="color:var(--mut);line-height:1.65">'+esc(a.bio)+'</p>'+
 '<dl class="kv"><dt>Years</dt><dd>'+esc(a.years)+'</dd><dt>Country</dt><dd>'+esc(a.country)+'</dd><dt>Language</dt><dd>'+esc(a.lang)+'</dd><dt>Genres</dt><dd>'+esc(a.genres.join(', '))+'</dd>'+
 '<dt>Source</dt><dd><a href="'+a.src+'" target="_blank" rel="noopener" style="color:#8a6a25;font-weight:700">Project Gutenberg ↗</a></dd></dl>'+
 '<div class="btnrow"><button class="btn gold" data-follow="'+a.id+'">'+(state.follows[a.id]?'Following ✓':'Follow Author')+'</button>'+
 '<button class="btn light" data-go="clubs">Join a Book Club</button></div></div></div>'+
 '<div><h2 style="margin-top:0">Books</h2><div class="grid2">'+books.map(bookCard).join('')+'</div>'+
 '<h2 style="margin:28px 0 14px">Readings & Discussions of Their Work</h2>'+(eps.length?'<div class="grid2">'+eps.map(episodeCard).join('')+'</div>':'<div class="empty">No planned sessions yet.</div>')+
 '<h2 style="margin:28px 0 14px">Reading Sessions</h2>'+(evs.length?'<div class="grid2">'+evs.map(eventCard).join('')+'</div>':'<div class="empty">No reading sessions announced yet — dates to be announced.</div>')+
 '</div></div></div>';
}
function viewBooks(){
 var genres=uniq(BOOKS.map(function(b){return b.genre}));
 app.innerHTML=pagehero('Library · Book Collection','Book Collection','Fifteen public-domain classics from Project Gutenberg — every title free to read in full, with its author, readings and book clubs in one place.')+
 '<div class="wrap"><div class="pillnav" id="genrePills"><button class="active" data-genre="">All genres</button>'+
 genres.map(function(g){return '<button data-genre="'+esc(g)+'">'+esc(g)+'</button>'}).join('')+'</div>'+
 '<div class="filters"><label>Search books<input type="text" id="bSearch" placeholder="Title or author…"></label></div>'+
 '<div class="grid4" id="bookGrid"></div>'+
 '<p class="srcnote" style="margin-top:18px">Catalogue sourced from <a href="https://www.gutenberg.org" target="_blank" rel="noopener">Project Gutenberg</a> (metadata via its catalogue records / Gutendex), cross-checked with <a href="https://openlibrary.org" target="_blank" rel="noopener">Open Library</a>. All fifteen titles are public domain in the USA. No ISBNs, publishers, awards or reviews are claimed.</p></div>';
 var genre='';
 function render(){
  var q=document.getElementById('bSearch').value.toLowerCase();
  var list=BOOKS.filter(function(b){return (!genre||b.genre===genre)&&(!q||b.title.toLowerCase().indexOf(q)>=0||authorName(b.author).toLowerCase().indexOf(q)>=0)});
  document.getElementById('bookGrid').innerHTML=list.length?list.map(bookCard).join(''):'<div class="empty">No books match. Try another title or genre.</div>';
 }
 document.querySelectorAll('#genrePills button').forEach(function(b){b.onclick=function(){
  genre=b.dataset.genre;
  document.querySelectorAll('#genrePills button').forEach(function(x){x.classList.toggle('active',x===b)});
  render();};});
 document.getElementById('bSearch').oninput=render;
 render();}
function viewBook(id){
 var b=byId(BOOKS,id)||BOOKS[0];var a=byId(AUTHORS,b.author);
 var eps=EPISODES.filter(function(e){return e.book===b.id});
 var related=BOOKS.filter(function(x){return x.id!==b.id&&(x.genre===b.genre||x.author===b.author)}).slice(0,2);
 app.innerHTML=pagehero('Book · '+esc(b.genre),esc(b.title),'by '+esc(a.name))+
 '<div class="wrap"><div class="detail"><div><img class="detailcover" src="'+b.cover+'" alt="Cover of '+esc(b.title)+' (Project Gutenberg)"></div>'+
 '<div><p style="font-size:19px;line-height:1.65">'+esc(b.desc)+'</p>'+
 '<dl class="kv"><dt>Author</dt><dd><button class="linkbtn" data-go="author:'+a.id+'">'+esc(a.name)+' ('+esc(a.years)+')</button></dd>'+
 '<dt>Genre</dt><dd>'+esc(b.genre)+'</dd><dt>Language</dt><dd>'+esc(b.lang)+'</dd>'+
 '<dt>Subjects</dt><dd>'+b.subjects.map(function(x){return '<span class="chip">'+esc(x)+'</span>'}).join(' ')+'</dd>'+
 '<dt>Gutenberg ID</dt><dd>#'+b.gid+'</dd>'+
 '<dt>Rights</dt><dd>Public domain in the USA (Project Gutenberg)</dd>'+
 '<dt>Source</dt><dd><a href="'+b.read+'" target="_blank" rel="noopener" style="color:#8a6a25;font-weight:700">Project Gutenberg eBook #'+b.gid+' ↗</a></dd></dl>'+
 '<div class="btnrow"><a class="btn gold" href="'+b.read+'" target="_blank" rel="noopener">Read on Project Gutenberg ↗</a>'+
 '<button class="btn light" data-save="'+b.id+'">'+(state.saves[b.id]?'Saved to Library ✓':'Save to Library')+'</button>'+
 '<button class="btn light" data-go="author:'+a.id+'">About the Author</button>'+
 '<button class="btn light" data-go="clubs">Discuss in a Book Club</button>'+
 '<button class="btn light" data-go="book-chat">Book Chat</button></div>'+
 '<p class="srcnote" style="margin-top:16px">Where to read: <a href="'+b.read+'" target="_blank" rel="noopener">Project Gutenberg (free, primary)</a> · '+
 '<a href="https://openlibrary.org/search?q='+encodeURIComponent(b.title)+'" target="_blank" rel="noopener">Open Library</a> · '+
 'Retailer links for featured contemporary titles appear here once bookseller partners connect.</p>'+
 '<h2 style="margin:30px 0 14px">Readings & Discussions</h2>'+(eps.length?'<div class="grid2">'+eps.map(episodeCard).join('')+'</div>':'<div class="empty">No planned sessions yet — dates to be announced.</div>')+
 (related.length?'<h2 style="margin:30px 0 14px">Readers Also Explored</h2><div class="grid2">'+related.map(bookCard).join('')+'</div>':'')+
 '</div></div></div>';
}

/* ================= EPISODES / EVENTS / CLUBS / NEWS ================= */
function viewEpisodes(){
 app.innerHTML=pagehero('Episodes','Classic Readings & Discussions','Planned programme concepts built around public-domain classics — readings and discussions with dates to be announced. Historical authors are featured through their work.')+
 '<div class="wrap"><div class="tabs" id="epTabs"><button class="active" data-cat="">All</button>'+
 EP_CATS.map(function(c){return '<button data-cat="'+esc(c)+'">'+esc(c)+'</button>'}).join('')+'</div>'+
 '<div class="grid4" id="epGrid">'+EPISODES.map(episodeCard).join('')+'</div>'+
 '<div class="panel" style="margin-top:24px"><h2>Transcripts & podcast feeds</h2><p style="color:var(--mut);line-height:1.65">Episodes support searchable transcripts with timestamps and speaker labels, published after editorial review. Each show also generates a podcast RSS feed for major platforms once the media backend is connected.</p></div></div>';
 document.querySelectorAll('#epTabs button').forEach(function(btn){btn.onclick=function(){
  document.querySelectorAll('#epTabs button').forEach(function(x){x.classList.remove('active')});btn.classList.add('active');
  var list=btn.dataset.cat?EPISODES.filter(function(e){return e.cat===btn.dataset.cat}):EPISODES;
  document.getElementById('epGrid').innerHTML=list.length?list.map(episodeCard).join(''):'<div class="empty">No episodes in this category yet.</div>';};});
}
function viewEvents(){
 app.innerHTML=pagehero('Events','Reading Sessions & Book Clubs','Classic reading sessions and book-club meetings — dates to be announced. Register your interest and we will keep you posted.')+
 '<div class="wrap"><div class="grid3">'+EVENTS.map(eventCard).join('')+'</div>'+
 '<div class="panel" style="margin-top:24px"><h2>Host an event with us</h2><p style="color:var(--mut);line-height:1.65">Publishers and literary organizations can promote launches and festivals to the Book Radio audience.</p><button class="btn small" data-go="for-publishers">Partner With Us</button></div></div>';
}
function viewClubs(){
 app.innerHTML=pagehero('Book Clubs','Read Together','Classic book clubs with live sessions, current picks and moderated discussion — every title free to read on Project Gutenberg.')+
 '<div class="wrap"><div class="grid4">'+CLUBS.map(function(c){
   return '<article class="card"><p class="kicker">'+c.privacy+' club · open to readers</p><h3>'+c.name+'</h3>'+
   '<p>Now reading “'+esc(bookTitle(c.book))+'” by '+esc(authorName(byId(BOOKS,c.book).author))+'</p><p>'+c.desc+'</p>'+
   '<div class="foot"><button class="btn small gold" data-join="'+c.id+'">'+(state.joined[c.id]?'Joined ✓':'Join Club')+'</button>'+
   '<button class="btn small light" data-go="book:'+c.book+'">View Book</button></div></article>'}).join('')+'</div>'+
 '<div class="panel" style="margin-top:24px"><h2>Start your own club</h2><p style="color:var(--mut);line-height:1.65">Create a public or private club, choose the current book, schedule meetings and moderate discussion. Club creation opens with member accounts (see Membership).</p><button class="btn small" data-go="membership">See Membership</button></div></div>';
}
function viewNews(){
 app.innerHTML=pagehero('Editorial · Magazine','The Book Radio Magazine','Stories behind the great books on our shelf — and where to read them free.')+
 '<div class="wrap"><div class="grid3">'+NEWS.map(function(n){
   var b=byId(BOOKS,n.book);
   return '<article class="card"><img class="coverimg" src="'+b.cover+'" alt="Cover of '+esc(b.title)+'">'+
   '<p class="kicker">'+n.kicker+'</p><h3>'+n.title+'</h3><p>'+n.desc+'</p>'+
   '<div class="foot"><button class="btn small gold" data-go="article:'+n.id+'">Read Article</button>'+
   '<button class="btn small light" data-go="book:'+n.book+'">View Book</button></div></article>'}).join('')+'</div>'+
 '<div class="panel" style="margin-top:26px"><h2>Write for the magazine</h2><p style="color:var(--mut);line-height:1.65">Authors and critics: pitch a classics feature, a craft essay or a reading-list column to the editorial desk.</p>'+
 '<button class="btn small gold" data-go="contact:editorial">Pitch the Editors</button></div></div>';}

/* ================= FOR AUTHORS / PUBLISHERS ================= */
function viewForAuthors(){
 var genres=uniq(BOOKS.map(function(b){return b.genre}).concat(['Nonfiction','Children’s','Young Adult','Other']));
 app.innerHTML=pagehero('For Authors','YOUR BOOK DESERVES TO BE HEARD','Radio interviews, podcast appearances, book launches, author spotlights, literary discussions, featured placements and live events.')+
 '<div class="wrap"><div class="grid3" style="margin-bottom:24px">'+
 [['🎙','Radio Interviews','A flagship interview conversation about your book and your story.'],
  ['📚','Featured Placements','Your title in the book directory, newsletters and show notes.'],
  ['🎉','Live Launches','Launch events streamed to readers, with audience Q&A.']]
 .map(function(x){return '<article class="card"><div style="font-size:30px" aria-hidden="true">'+x[0]+'</div><h3>'+x[1]+'</h3><p>'+x[2]+'</p></article>'}).join('')+'</div>'+
 '<div class="panel"><h2>Submit Your Book</h2>'+
 '<p style="color:var(--mut);line-height:1.65">Every submission is reviewed by our editorial team before publication. Workflow: <strong>Submitted → Under Review → Approved → Scheduled → Published</strong>. You can track your submission in the Author Dashboard; status-change emails activate with the email provider.</p>'+
 '<form class="grid" id="submitForm" novalidate>'+
 field('Author name *','author','text','Your full name',true)+field('Email *','email','email','you@example.com',true)+
 field('Book title *','title','text','Title of your book',true)+
 '<label class="field"><span>Genre *</span><select name="genre" required><option value="">Choose a genre</option>'+genres.map(function(g){return '<option>'+g+'</option>'}).join('')+'</select></label>'+
 '<label class="field full"><span>Book description *</span><textarea name="description" required placeholder="What is your book about? Who is it for?"></textarea></label>'+
 '<label class="field full"><span>Author biography *</span><textarea name="bio" required placeholder="A short biography for your author profile"></textarea></label>'+
 '<label class="field"><span>Book cover</span><input type="file" name="cover" accept="image/*"><small>Image upload activates with media storage; the file name is recorded in this demo.</small></label>'+
 field('Publisher (if any)','publisher','text','Publisher name')+
 field('Publication date','pubdate','date','')+field('ISBN (if available)','isbn','text','Only if officially assigned')+
 field('Website','website','url','https://…')+field('Social profiles','social','text','Links or handles')+
 field('Interview topic *','topic','text','What would you love to discuss on air?',true)+
 field('Preferred availability','availability','text','e.g. Weekday mornings, GMT')+
 '<label class="field full"><span>Additional information</span><textarea name="extra" placeholder="Anything else our editors should know"></textarea></label>'+
 field('Buy / read link','buylink','url','https://…')+
 '<label class="field"><span>Author headshot</span><input type="file" name="headshot" accept="image/*"><small>Used on your author profile after review.</small></label>'+
 '<label class="field"><span>Attachments</span><input type="file" name="attachments" multiple><small>Press kit, sample chapter, etc.</small></label>'+
 '<label class="full" style="display:flex;gap:10px;align-items:flex-start;line-height:1.55"><input type="checkbox" name="rights" style="width:20px;height:20px;margin-top:3px;accent-color:var(--navy)"> <span>I confirm I hold the rights to submit this book and grant DAMGREATBRAND Book Radio permission to feature and discuss it. I keep all my rights. *</span></label>'+
 '<div class="full"><p class="formerr" id="submitErr" role="alert"></p><button class="btn gold" type="submit">Submit Your Book</button></div>'+
 '</form><div id="submitDone"></div></div></div>';
 document.getElementById('submitForm').onsubmit=function(e){
  e.preventDefault();var f=e.target;var err=document.getElementById('submitErr');
  var req=['author','email','title','genre','description','bio','topic'];
  for(var i=0;i<req.length;i++){if(!f[req[i]].value.trim()){err.textContent='Please complete the required field: '+req[i]+'.';f[req[i]].focus();return}}
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.value)){err.textContent='Please enter a valid email address.';f.email.focus();return}
  if(!f.rights.checked){err.textContent='Please confirm you hold the rights to submit this book.';f.rights.focus();return}
  err.textContent='';
  var sub={id:'sub'+Date.now(),author:f.author.value.trim(),email:f.email.value.trim(),title:f.title.value.trim(),genre:f.genre.value,status:'Submitted',when:'Just now',
   cover:f.cover.files&&f.cover.files[0]?f.cover.files[0].name:'',topic:f.topic.value.trim()};
  state.submissions.unshift(sub);
  document.getElementById('submitDone').innerHTML='<div class="success" style="margin-top:20px"><strong>Submission received.</strong> “'+esc(sub.title)+'” by '+esc(sub.author)+' is now in the editorial queue.'+
   stepsHTML(sub.status)+'<p>Track it in the Author Dashboard. Admins review it in the Admin submission queue.</p>'+
   '<div class="btnrow"><button class="btn small" data-go="author-dash">Open Author Dashboard</button><button class="btn small light" data-go="admin">View Admin Queue</button></div></div>';
  toast('Book submission received');
  document.getElementById('submitDone').scrollIntoView({behavior:'smooth'});
 };
}
function field(label,name,type,ph,req){
 return '<label class="field"><span>'+label+'</span><input type="'+type+'" name="'+name+'" placeholder="'+(ph||'')+'"'+(req?' required':'')+'></label>';}
function stepsHTML(status){
 var steps=['Submitted','Under Review','Approved','Scheduled','Published'];
 var idx=steps.indexOf(status);
 return '<div class="steps">'+steps.map(function(s,i){return '<span class="'+(i<=idx?'on':'')+'">'+s+'</span>'}).join('')+'</div>';}
function viewForPublishers(){
 app.innerHTML=pagehero('For Publishers','CONNECT YOUR BOOKS WITH A GLOBAL LITERARY AUDIENCE','Author interviews, book launches, sponsored programs, featured books, literary campaigns, publisher interviews and event promotion.')+
 '<div class="wrap"><div class="grid3" style="margin-bottom:24px">'+
 [['Author Campaigns','Interviews and spotlights timed to your publication calendar.'],
  ['Sponsored Programs','Branded segments and sponsored shows with clear labelling.'],
  ['Event Promotion','Launches and festivals promoted to clubs and listeners worldwide.']]
 .map(function(x){return '<article class="card"><h3>'+x[0]+'</h3><p>'+x[1]+'</p></article>'}).join('')+'</div>'+
 '<div class="panel"><h2>Partner With Us</h2><p style="color:var(--mut);line-height:1.65">Tell us about your list and campaign goals. Publisher accounts add books and authors, request interviews and sponsored programs, and track campaign analytics from the Publisher Dashboard.</p>'+
 '<form class="grid" id="pubForm" novalidate>'+
 field('Publisher / organization *','org','text','Organization name',true)+field('Contact name *','contact','text','Your name',true)+
 field('Work email *','email','email','you@publisher.com',true)+
 '<label class="field"><span>I’m interested in</span><select name="interest"><option>Author interviews</option><option>Book launch</option><option>Sponsored program</option><option>Featured books</option><option>Event promotion</option></select></label>'+
 '<label class="field full"><span>About your campaign *</span><textarea name="message" required placeholder="Titles, dates, audience, goals…"></textarea></label>'+
 '<div class="full"><p class="formerr" id="pubErr" role="alert"></p><button class="btn gold" type="submit">Partner With Us</button></div></form>'+
 '<div id="pubDone"></div></div></div>';
 document.getElementById('pubForm').onsubmit=function(e){
  e.preventDefault();var f=e.target;var err=document.getElementById('pubErr');
  if(!f.org.value.trim()||!f.contact.value.trim()||!f.message.value.trim()){err.textContent='Please complete the required fields.';return}
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.value)){err.textContent='Please enter a valid work email.';return}
  err.textContent='';
  document.getElementById('pubDone').innerHTML='<div class="success" style="margin-top:20px"><strong>Partnership request received.</strong> Our team will reply to '+esc(f.email.value)+' about '+esc(f.interest.value.toLowerCase())+' for '+esc(f.org.value)+'.</div>';
  toast('Partnership request received');};
}

/* ================= MEMBERSHIP / ABOUT / CONTACT / AUTH ================= */
function viewMembership(){
 app.innerHTML=pagehero('Membership','Join Book Radio','Free listening for everyone — Premium, Author and Publisher plans for those who want more.')+
 '<div class="wrap"><div class="grid4">'+PLANS.map(planCard).join('')+'</div>'+
 '<div class="notice" style="margin-top:24px"><strong>Payments.</strong> Checkout connects to Stripe and/or Paystack (monthly and annual billing, coupons, trials, invoices, refunds, multi-currency). Raw card details are never stored. Until payment keys are added in Admin → Integrations, choosing a plan updates your demo account only — no charge is made.</div></div>';
}
function viewAbout(){
 app.innerHTML=pagehero('About','Where Books, Authors & Readers Connect','Book Radio is a literary broadcasting network by DAMGREATBRAND: live radio and video programmes, book and author discovery, episodes, events and book clubs.')+
 '<div class="wrap"><div class="split" style="align-items:start"><div class="panel"><h2>Our Story</h2>'+
 '<p style="color:var(--mut);line-height:1.75">Book Radio began with a simple conviction: great books deserve a voice. We built a home where the public-domain classics are read aloud and discussed, living authors are interviewed about their work, and readers meet across cities and time zones.</p>'+
 '<p style="color:var(--mut);line-height:1.75">Our founding shelf holds '+BOOKS.length+' verified classics by '+AUTHORS.length+' authors, with '+SHOWS.length+' programmes and '+EPISODES.length+' planned reading concepts — and our doors are open to the authors writing today.</p></div>'+
 '<div class="panel"><h2>Mission &amp; Vision</h2>'+
 '<p style="color:var(--mut);line-height:1.75"><strong style="color:var(--ink)">Mission:</strong> to connect books, authors and readers through live literary broadcasting that is honest, warm and reader-first.</p>'+
 '<p style="color:var(--mut);line-height:1.75"><strong style="color:var(--ink)">Vision:</strong> a global reading network where a book published anywhere can find its readers everywhere — starting with our proposed founding hubs in Lagos, Osogbo, London and New York.</p></div></div>'+
 '<div class="panel"><h2>Editorial Approach</h2><ul class="checklist">'+
 ['Classics are verified public domain and sourced from Project Gutenberg, with sources linked on every book page.',
  'Historical authors are celebrated through their work — we never imply they appeared on our programmes.',
  'Paid features and sponsored programmes are always clearly labelled.',
  'Reviews and testimonials are published only when real readers and authors write them, after moderation.',
  'Audience numbers are reported honestly; demo and proposed content is labelled as such.',
  'Authors keep their rights — submission grants only permission to feature and discuss the work.']
 .map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul></div>'+
 '<div class="grid3">'+[['Honesty','Real catalogue, real sources, no invented claims.'],
  ['Warmth','A literary room where every reader belongs.'],
  ['Craft','Prepared hosts, researched interviews, careful editing.']]
 .map(function(x){return '<article class="card"><h3>'+x[0]+'</h3><p>'+x[1]+'</p></article>'}).join('')+'</div>'+
 '<div class="panel" style="margin-top:22px"><h2>Sources — our classics catalogue</h2><p style="color:var(--mut);line-height:1.7">Our author and book catalogue ('+AUTHORS.length+' authors, '+BOOKS.length+' books) is sourced from <a href="https://www.gutenberg.org" target="_blank" rel="noopener" style="color:#8a6a25;font-weight:700">Project Gutenberg</a>, using its catalogue metadata (also available via the <a href="https://gutendex.com" target="_blank" rel="noopener" style="color:#8a6a25;font-weight:700">Gutendex API</a>) and cross-checked with <a href="https://openlibrary.org" target="_blank" rel="noopener" style="color:#8a6a25;font-weight:700">Open Library</a>. Every title is public domain in the USA and free to read in full. Descriptions and biographies are original summaries written for Book Radio.</p>'+
 '<div class="btnrow"><button class="btn gold" data-go="live">▶ Listen Live</button><button class="btn light" data-go="get-featured">For Authors</button><button class="btn light" data-go="media-kit">Media Kit</button></div></div></div>';}
function viewContact(topic){
 var topics={editorial:'Editorial',support:'Support',partnerships:'Partnerships',press:'Press',general:'General question'};
 var selected=topics[topic]||'General question';
 app.innerHTML=pagehero('Contact','Talk to Book Radio','Editorial, support and partnership enquiries — we read everything.')+
 '<div class="wrap"><div class="grid2" style="align-items:start"><div>'+
 '<div class="notice"><strong>Official contacts only.</strong> DAMGREATBRAND Book Radio will only ever contact you from our official channels, listed here once confirmed. If someone claiming to represent us asks for payment or personal details through any other address, verify with us first — official contact details are being confirmed and will be published on this page.</div>'+
 '<div class="panel"><h2>Channels</h2>'+
 [['Editorial','Book submissions, features and magazine pitches.','editorial'],
  ['Support','Membership, listening and technical help.','support'],
  ['Partnerships','Publishers, retailers, festivals and community partners.','partnerships'],
  ['Press','Media enquiries and interview requests.','press']]
 .map(function(x){return '<div class="schedrow"><div><strong>'+x[0]+'</strong><br><small style="color:var(--mut)">'+x[1]+'</small></div>'+
  '<button class="btn small light" data-go="contact:'+x[2]+'">Write</button></div>'}).join('')+
 '<p style="color:var(--mut);font-size:15px;line-height:1.65">Official email and phone: <em>to be confirmed and published here</em>. Until then, this form is the fastest way to reach the desk.</p></div></div>'+
 '<div class="panel"><h2>Send a Message</h2><form class="grid" id="contactForm" novalidate>'+
 field('Your name *','name','text','Full name',true)+field('Email *','email','email','you@example.com',true)+
 '<label class="field full"><span>Topic</span><select name="topic">'+
 ['General question','Editorial','Support','Partnerships','Press','Author submission','Events'].map(function(t){
  return '<option'+(t===selected?' selected':'')+'>'+t+'</option>'}).join('')+'</select></label>'+
 '<label class="field full"><span>Message *</span><textarea name="message" required placeholder="How can we help?"></textarea></label>'+
 '<div class="full"><p class="formerr" id="contactErr" role="alert"></p><button class="btn gold" type="submit">Send Message</button></div></form>'+
 '<div id="contactDone"></div></div></div></div>';
 document.getElementById('contactForm').onsubmit=function(e){
  e.preventDefault();var f=e.target;var err=document.getElementById('contactErr');
  if(!f.name.value.trim()||!f.message.value.trim()){err.textContent='Please add your name and a message.';return}
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.value)){err.textContent='Please enter a valid email address.';return}
  err.textContent='';
  document.getElementById('contactDone').innerHTML='<div class="success" style="margin-top:20px"><strong>Message received.</strong> Thank you, '+esc(f.name.value)+'. The '+esc(f.topic.value.toLowerCase())+' desk will reply to '+esc(f.email.value)+'.</div>';
  toast('Message sent');};}
function authView(mode){
 var isLogin=mode==='login';
 app.innerHTML=pagehero(isLogin?'Login':'Sign Up',isLogin?'Welcome Back':'Join Book Radio',
  'Demo accounts only: this preview signs you in locally in this page. Production accounts use email/password plus Google and Apple sign-in with server-side security.')+
 '<div class="wrap"><div class="panel" style="max-width:560px;margin:0 auto"><form id="authForm" novalidate>'+
 (isLogin?'':'<label class="field" style="margin-bottom:14px"><span>Your name *</span><input type="text" name="name" required placeholder="Full name"></label>')+
 '<label class="field" style="margin-bottom:14px"><span>Email *</span><input type="email" name="email" required placeholder="you@example.com"></label>'+
 '<label class="field" style="margin-bottom:14px"><span>Password *</span><input type="password" name="password" required placeholder="••••••••"></label>'+
 '<label class="field" style="margin-bottom:18px"><span>I am joining as</span><select name="role"><option value="dashboard">Listener / Reader</option><option value="author-dash">Author</option><option value="host-dash">Host</option><option value="publisher-dash">Publisher</option><option value="admin">Administrator (demo)</option></select></label>'+
 '<p class="formerr" id="authErr" role="alert"></p>'+
 '<button class="btn gold" type="submit" style="width:100%">'+(isLogin?'Login (demo)':'Create Account (demo)')+'</button>'+
 '<p style="text-align:center;color:var(--mut)">'+(isLogin?'New here? <button class="linkbtn" data-go="signup">Sign up</button>':'Already a member? <button class="linkbtn" data-go="login">Login</button>')+'</p>'+
 '</form></div></div>';
 document.getElementById('authForm').onsubmit=function(e){
  e.preventDefault();var f=e.target;var err=document.getElementById('authErr');
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.value)){err.textContent='Please enter a valid email address.';return}
  if(f.password.value.length<6){err.textContent='Password must be at least 6 characters (demo rule).';return}
  var name=isLogin?f.email.value.split('@')[0]:(f.name.value.trim()||f.email.value.split('@')[0]);
  state.user={name:name,email:f.email.value,role:f.role.value};
  updateAuthButtons();toast('Signed in as '+name+' (demo account)');
  go(f.role.value);};
}
function updateAuthButtons(){
 document.getElementById('loginBtn').textContent=state.user?state.user.name:'Login';
 document.getElementById('signupBtn').textContent=state.user?'Dashboard':'Sign Up';
 document.getElementById('loginBtn').dataset.go=state.user?'dashboard':'login';
 document.getElementById('signupBtn').dataset.go=state.user?'dashboard':'signup';
}

/* ================= DASHBOARDS ================= */
function dashTabs(active){
 var tabs=[['dashboard','My Dashboard'],['author-dash','Author'],['host-dash','Host'],['publisher-dash','Publisher'],['admin','Admin']];
 return '<div class="tabs">'+tabs.map(function(t){return '<button class="'+(t[0]===active?'active':'')+'" data-go="'+t[0]+'">'+t[1]+'</button>'}).join('')+'</div>';
}
function statCards(list){
 return '<div class="statgrid">'+list.map(function(s){return '<div class="stat"><b>'+s[0]+'</b><span>'+s[1]+'</span></div>'}).join('')+'</div>';}
function savedList(){
 var items=[];
 Object.keys(state.saves).forEach(function(id){
  var b=byId(BOOKS,id),e=byId(EPISODES,id);
  if(b)items.push({label:'📚 '+b.title+' — '+authorName(b.author),go:'book:'+b.id});
  if(e)items.push({label:'🎧 '+e.title+' — '+showName(e.show),go:'episodes'});});
 return items;}
function viewDashboard(){
 var followed=AUTHORS.filter(function(a){return state.follows[a.id]});
 var saved=savedList();
 var rems=EVENTS.filter(function(e){return state.reminders[e.id]});
 app.innerHTML=pagehero('User Dashboard','Hello'+(state.user?', '+esc(state.user.name):''),'Your followed authors, saved books and episodes, reminders and membership — demo account, stored in this page.')+
 '<div class="wrap">'+dashTabs('dashboard')+
 statCards([[followed.length,'Authors followed'],[saved.length,'Saved items'],[rems.length,'Sessions registered'],[state.plan,'Membership plan']])+
 '<div class="grid2" style="align-items:start"><div class="panel"><h2>Followed Authors</h2>'+
 (followed.length?followed.map(function(a){return '<div class="schedrow"><strong>'+esc(a.name)+'</strong><button class="btn small light" data-go="author:'+a.id+'">View</button></div>'}).join(''):'<p style="color:var(--mut)">You are not following any authors yet.</p><button class="btn small gold" data-go="authors">Discover Authors</button>')+'</div>'+
 '<div class="panel"><h2>Library — Saved Books & Episodes</h2>'+
 (saved.length?saved.map(function(s){return '<div class="schedrow"><span>'+esc(s.label)+'</span><button class="btn small light" data-go="'+s.go+'">Open</button></div>'}).join(''):'<p style="color:var(--mut)">Nothing saved yet. Save a book or episode and it will appear here.</p><button class="btn small gold" data-go="books">Browse Books</button>')+'</div></div>'+
 '<div class="grid2" style="align-items:start"><div class="panel"><h2>Reminders</h2>'+
 (rems.length?rems.map(function(ev){return '<div class="schedrow"><div><strong>'+esc(ev.title)+'</strong><br><small style="color:var(--mut)">Date to be announced</small></div><span class="countdown">TBA</span></div>'}).join(''):'<p style="color:var(--mut)">No sessions registered yet.</p><button class="btn small gold" data-go="events">See Sessions</button>')+'</div>'+
 '<div class="panel"><h2>Account & Notifications</h2><p style="color:var(--mut);line-height:1.65">Plan: <strong>'+esc(state.plan)+'</strong>. Notification preferences (show starting, favorite author live, new episode, event reminders) are managed here in production, with email, push and in-app delivery.</p>'+
 '<div class="checks"><label><input type="checkbox" checked data-pref> Show reminders</label><label><input type="checkbox" checked data-pref> New episodes</label><label><input type="checkbox" data-pref> Marketing email</label></div>'+
 '<p style="margin-top:16px"><button class="btn small light" data-go="membership">Manage Membership</button> '+(state.user?'<button class="btn small light" id="logoutBtn">Log Out (demo)</button>':'<button class="btn small gold" data-go="login">Login (demo)</button>')+'</p></div></div></div>';
 var lo=document.getElementById('logoutBtn');
 if(lo)lo.onclick=function(){state.user=null;updateAuthButtons();toast('Logged out');viewDashboard();};
 document.querySelectorAll('[data-pref]').forEach(function(c){c.onchange=function(){toast('Notification preference updated (demo)')}});
}
function viewAuthorDash(){
 app.innerHTML=pagehero('Author Dashboard','Author Portal','Manage your profile, submit books, request appearances and track your published episodes.')+
 '<div class="wrap">'+dashTabs('author-dash')+
 statCards([[state.submissions.length,'Submissions'],['3','Published episodes (demo)'],['1','Scheduled appearance (demo)'],['1,240','Profile views (demo)']])+
 '<div class="panel"><h2>My Submissions</h2>'+submissionsTable(false)+
 '<p style="margin-top:16px"><button class="btn gold" data-go="for-authors">Submit Another Book</button></p></div>'+
 '<div class="grid2" style="align-items:start"><div class="panel"><h2>Profile</h2><p style="color:var(--mut);line-height:1.65">Biography, photo, genres, country, language, social links and website — edited here, published to the Author Directory after review.</p><button class="btn small light" data-go="authors">View Directory</button></div>'+
 '<div class="panel"><h2>Analytics</h2><p style="color:var(--mut)">Episode plays (demo)</p><div class="meter"><i style="width:72%"></i></div><p style="color:var(--mut)">Profile followers (demo)</p><div class="meter"><i style="width:48%"></i></div><p style="color:var(--mut);font-size:14px">Real analytics connect with the backend — see Admin → Integrations.</p></div></div></div>';
}
function submissionsTable(admin){
 if(!state.submissions.length)return '<div class="empty">No submissions yet.</div>';
 return '<table><thead><tr><th>Book</th><th>Author</th><th>Genre</th><th>Status</th><th>Submitted</th>'+(admin?'<th>Review</th>':'')+'</tr></thead><tbody>'+
 state.submissions.map(function(s){
  var cls=s.status==='Published'||s.status==='Approved'||s.status==='Scheduled'?'ok':(s.status==='Rejected'?'bad':'warn');
  return '<tr><td><strong>'+esc(s.title)+'</strong>'+(s.topic?'<br><small style="color:var(--mut)">Topic: '+esc(s.topic)+'</small>':'')+'</td><td>'+esc(s.author)+'<br><small style="color:var(--mut)">'+esc(s.email)+'</small></td><td>'+esc(s.genre)+'</td>'+
  '<td><span class="status '+cls+'">'+esc(s.status)+'</span></td><td>'+esc(s.when)+'</td>'+
  (admin?'<td><button class="btn small light" data-sub-next="'+s.id+'">Advance</button> <button class="btn small light" data-sub-reject="'+s.id+'">Reject</button></td>':'')+'</tr>'}).join('')+
 '</tbody></table>';}
function viewHostDash(){
 var myShows=SHOWS.slice(0,3);
 app.innerHTML=pagehero('Host Dashboard','Host Portal','Your upcoming shows, guests, show notes and audience — plus live broadcast access.')+
 '<div class="wrap">'+dashTabs('host-dash')+
 statCards([['3','My shows'],['2','Broadcasts this week'],['12','Published episodes (demo)'],['4,860','Listeners this month (demo)']])+
 '<div class="panel"><h2>Upcoming Broadcasts (proposed)</h2>'+myShows.map(function(s,i){var d=new Date(Date.now()+(i*5+3)*3600000);
   return '<div class="schedrow"><div><strong>'+esc(s.name)+'</strong><br><small style="color:var(--mut)">Featured classic: “'+esc(bookTitle(BOOKS[i].id))+'” by '+esc(authorName(AUTHORS[i].id))+' · '+esc(fmtWhen(d))+'</small></div>'+
   '<span class="countdown" data-countdown="'+d.getTime()+'">'+fmtCountdown(d-Date.now())+'</span>'+
   '<button class="btn small gold" data-go="live">Go Live</button></div>'}).join('')+'</div>'+
 '<div class="grid2" style="align-items:start"><div class="panel"><h2>Show Notes</h2><label class="field"><span>Notes for next broadcast</span><textarea id="hostNotes" placeholder="Questions, readings, listener prompts…"></textarea></label>'+
 '<p style="margin-top:12px"><button class="btn small" id="saveNotes">Save Notes (demo)</button></p><p class="formmsg" id="notesMsg"></p></div>'+
 '<div class="panel"><h2>Featured Classics</h2>'+AUTHORS.slice(0,3).map(function(a){return '<div class="schedrow"><strong>'+esc(a.name)+' ('+esc(a.years)+')</strong><span class="status ok">In catalogue</span></div>'}).join('')+
 '<p style="color:var(--mut);font-size:14px">Guest invitations for contemporary authors send by email once the provider is connected.</p></div></div></div>';
 document.getElementById('saveNotes').onclick=function(){
  document.getElementById('notesMsg').textContent=document.getElementById('hostNotes').value.trim()?'Show notes saved for this session (demo).':'Write some notes first.';
  toast('Show notes saved (demo)');};
}
function viewPublisherDash(){
 app.innerHTML=pagehero('Publisher Dashboard','Publisher Portal','Your books, authors, campaigns and promotional placements in one place.')+
 '<div class="wrap">'+dashTabs('publisher-dash')+
 statCards([['6','Books listed (demo)'],['4','Authors (demo)'],['2','Active campaigns (demo)'],['18,400','Campaign reach (demo)']])+
 '<div class="panel"><h2>Campaigns</h2><table><thead><tr><th>Campaign</th><th>Type</th><th>Status</th><th>Reach (demo)</th></tr></thead><tbody>'+
 [['Pride and Prejudice — classics season (demo)','Classic readings','Live','9,200'],['Poetry Hour — Dunbar special (demo)','Sponsored program','Scheduled','—'],['Voices of Freedom book club (demo)','Featured books','Under review','—']]
 .map(function(r){return '<tr><td><strong>'+r[0]+'</strong></td><td>'+r[1]+'</td><td><span class="status '+(r[2]==='Live'?'ok':'warn')+'">'+r[2]+'</span></td><td>'+r[3]+'</td></tr>'}).join('')+
 '</tbody></table><p style="margin-top:16px"><button class="btn gold" data-go="for-publishers">Request a Campaign</button></p></div>'+
 '<div class="grid2" style="align-items:start"><div class="panel"><h2>Catalogue</h2><p style="color:var(--mut);line-height:1.65">Add books and authors, request interviews and sponsored programs, and manage billing. Catalogue entries publish after editorial review.</p><button class="btn small light" data-go="books">View Book Directory</button></div>'+
 '<div class="panel"><h2>Billing</h2><p style="color:var(--mut);line-height:1.65">Invoices, payment history and subscription management connect to Stripe/Paystack. No card details are ever stored on Book Radio.</p><button class="btn small light" data-go="membership">See Plans</button></div></div></div>';
}
function viewAdmin(){
 app.innerHTML=pagehero('Admin Dashboard','Network Control Center','Operate the entire Book Radio network: content, broadcast, users, commerce, analytics and settings.')+
 '<div class="wrap">'+dashTabs('admin')+
 statCards([[SHOWS.length,'Shows'],[EPISODES.length,'Episode concepts'],[EVENTS.length,'Reading sessions'],[CLUBS.length,'Book clubs']])+
 statCards([[AUTHORS.length,'Authors (Gutenberg)'],[BOOKS.length,'Books (Gutenberg)'],[state.submissions.length,'Submissions in queue'],[state.streamUrl?'Connected':'Demo','Stream status']])+
 '<div class="panel"><h2>Broadcast & Stream Health</h2>'+
 '<p><span class="status '+(state.streamUrl?'ok':'warn')+'">'+(state.streamUrl?'Primary stream URL configured':'Demo mode — no stream connected')+'</span> '+
 '<span class="status warn">Backup stream: not configured</span> <span class="status warn">Encoder: not connected</span></p>'+
 '<p style="color:var(--mut);line-height:1.65">Now playing: <strong>'+esc(showName(NOW.show))+'</strong> — host to be announced, featuring the work of '+esc(authorName(NOW.guest))+'. Production monitoring checks stream availability, bitrate, audio presence, encoder status and listener connections, auto-switches to the backup stream on failure, and alerts admins.</p>'+
 '<div class="btnrow"><button class="btn small gold" data-go="live">Open Live Radio</button><button class="btn small light" data-go="schedule">Manage Schedule</button></div></div>'+
 '<div class="panel"><h2>Submission Review Queue</h2>'+submissionsTable(true)+
 '<p style="color:var(--mut);font-size:14px">Advance moves a submission through Submitted → Under Review → Approved → Scheduled → Published. Status-change emails send once the email provider is connected.</p></div>'+
 '<div class="grid2" style="align-items:start">'+
 '<div class="panel"><h2>Content</h2>'+[['Authors ('+AUTHORS.length+')','Sourced: Project Gutenberg'],['Books ('+BOOKS.length+')','Sourced: Project Gutenberg'],['Shows ('+SHOWS.length+')','Programme formats'],['Episode concepts ('+EPISODES.length+')','Dates TBA'],['Reading sessions ('+EVENTS.length+')','Dates TBA'],['Classics features ('+NEWS.length+')','Published']].map(function(x){return '<div class="schedrow"><span>'+x[0]+'</span><span class="status ok">'+x[1]+'</span></div>'}).join('')+
 '<p style="color:var(--mut);font-size:14px">Homepage sections, hero text, featured content, banners, footer, navigation and SEO metadata are editable in the production CMS without code changes.</p></div>'+
 '<div class="panel"><h2>Users & Roles</h2>'+['Visitors','Listeners','Authors','Hosts','Publishers','Moderators','Editors','Administrators'].map(function(x){return '<div class="schedrow"><span>'+x+'</span><span class="status warn">RBAC at API level</span></div>'}).join('')+
 '<p style="color:var(--mut);font-size:14px">Permissions are enforced server-side, never by frontend hiding alone.</p></div></div>'+
 '<div class="grid2" style="align-items:start">'+
 '<div class="panel"><h2>Commerce</h2><p style="color:var(--mut);line-height:1.65">Plans (Free / Premium / Author / Publisher), payments, subscriptions, coupons and advertising campaigns. Revenue and conversion analytics appear once Stripe/Paystack and the database are connected — nothing here is faked.</p><button class="btn small light" data-go="membership">View Plans</button></div>'+
 '<div class="panel"><h2>Analytics</h2><p style="color:var(--mut)">Listening by show (demo)</p><div class="meter"><i style="width:84%"></i></div><p style="color:var(--mut)">On-demand plays (demo)</p><div class="meter"><i style="width:63%"></i></div><p style="color:var(--mut)">Event registrations (demo)</p><div class="meter"><i style="width:41%"></i></div><p style="color:var(--mut);font-size:14px">Production analytics: listeners, watch duration, geography, devices, retention, revenue — without exposing personal data.</p></div></div>'+
 '<div class="panel" id="integrations"><h2>Integrations & Setup — What’s Needed to Go Live</h2>'+
 '<p style="color:var(--mut);line-height:1.65">This preview is a complete front-end: the classics catalogue is real and sourced, while accounts, streaming and payments are demo/integration-ready. The services below turn it into the production platform. Secrets live in environment variables on the server — never in frontend code.</p>'+
 '<form id="streamForm"><label class="field"><span>Live stream URL (HLS .m3u8 or Icecast MP3/AAC)</span><input type="url" id="streamUrl" placeholder="https://your-stream.example.com/live.m3u8" value="'+esc(state.streamUrl)+'"></label>'+
 '<p style="margin:12px 0"><button class="btn gold" type="submit">Save & Connect Player</button> '+(state.streamUrl?'<button class="btn light" type="button" id="clearStream">Disconnect</button>':'')+'</p>'+
 '<p class="formmsg" id="streamMsg" role="status"></p></form>'+
 '<table><thead><tr><th>System</th><th>Service / credentials needed</th><th>Used for</th></tr></thead><tbody>'+
 [['Live radio','Streaming host (e.g. AzuraCast/Icecast, Live365, or self-hosted) + RTMP/SRT ingest keys + backup stream URL','24/7 broadcast, failover, now-playing metadata'],
  ['Live video','Mux / Cloudflare Stream / Amazon IVS account + playback & signing keys','Adaptive-bitrate video, viewer counts'],
  ['Database & API','PostgreSQL + API server (/api/v1) + Redis + object storage + CDN','Users, content, scheduling, media pipeline'],
  ['Authentication','Auth provider or server auth + Google/Apple OAuth client IDs','Accounts, RBAC, dashboards'],
  ['Payments','Stripe and/or Paystack secret + publishable keys + webhook secret','Memberships, invoices, refunds'],
  ['Email','Transactional provider (e.g. Resend, Postmark, SES) + verified domain','Welcome, reminders, submission status, double opt-in'],
  ['Realtime chat','WebSocket service (e.g. Ably, Pusher, or self-hosted)','Live chat, reactions, moderation'],
  ['Notifications','Push provider + VAPID/FCM keys','Show reminders, author-live alerts'],
  ['Analytics & monitoring','Analytics + error tracking (e.g. Plausible/PostHog, Sentry) + uptime checks','Audience, stream health, alerts'],
  ['Rights & legal','Licensing records, privacy policy, terms, takedown workflow','Copyright compliance, GDPR-style controls']]
 .map(function(r){return '<tr><td><strong>'+r[0]+'</strong></td><td>'+r[1]+'</td><td>'+r[2]+'</td></tr>'}).join('')+
 '</tbody></table></div>'+
 '<div class="panel"><h2>Settings</h2><div class="checks"><label><input type="checkbox" checked data-pref> Maintenance mode off</label><label><input type="checkbox" checked data-pref> Submissions open</label><label><input type="checkbox" data-pref> Advertising enabled</label><label><input type="checkbox" checked data-pref> Chat slow mode</label></div>'+
 '<p style="color:var(--mut);font-size:14px">Branding, streaming, email, notifications, SEO, security and integration settings live here in production.</p></div></div>';
 document.getElementById('streamForm').onsubmit=function(e){
  e.preventDefault();var v=document.getElementById('streamUrl').value.trim();
  var msg=document.getElementById('streamMsg');
  if(v&&!/^https?:\/\//.test(v)){msg.textContent='Please enter a full http(s) stream URL.';return}
  state.streamUrl=v;setStreamSource();
  msg.textContent=v?'Stream URL saved for this session. Press play in the player bar to test it.':'Stream URL cleared — back to demo mode.';
  toast(v?'Stream connected to player':'Demo mode');};
 var clr=document.getElementById('clearStream');
 if(clr)clr.onclick=function(){state.streamUrl='';setStreamSource();viewAdmin();toast('Stream disconnected — demo mode');};
 document.querySelectorAll('[data-pref]').forEach(function(c){c.onchange=function(){toast('Setting updated (demo)')}});
}
function viewDiscover(){
 app.innerHTML=pagehero('Discover','Discover Book Radio','Authors, books, shows and episodes worth your next hour.')+
 '<div class="wrap">'+sechead('Featured Authors','','authors','All authors')+'<div class="grid4">'+AUTHORS.slice(4,8).map(authorCard).join('')+'</div>'+
 sechead('Featured Books','','books','All books')+'<div class="grid4">'+BOOKS.slice(4,8).map(bookCard).join('')+'</div>'+
 sechead('Shows','','shows','All shows')+'<div class="grid4">'+SHOWS.slice(4,8).map(showCard).join('')+'</div></div>';
}
function viewLibrary(){
 var saved=savedList();
 app.innerHTML=pagehero('Library','Your Library','Saved books and episodes, followed shows and your listening history.')+
 '<div class="wrap">'+(saved.length?'<div class="panel">'+saved.map(function(s){return '<div class="schedrow"><span>'+esc(s.label)+'</span><button class="btn small light" data-go="'+s.go+'">Open</button></div>'}).join('')+'</div>'
  :'<div class="empty"><h2 style="margin-top:0">Your library is empty</h2><p>Save a book or episode and it will live here.</p><div class="btnrow" style="justify-content:center"><button class="btn gold" data-go="books">Browse Books</button><button class="btn light" data-go="episodes">Browse Episodes</button></div></div>')+
 '<div class="panel"><h2>Planned Classic Sessions</h2>'+EPISODES.slice(0,3).map(function(e){return '<div class="schedrow"><div><strong>'+esc(e.title)+'</strong><br><small style="color:var(--mut)">'+esc(showName(e.show))+' · planned '+e.mins+' min · date TBA</small></div><button class="btn small gold" data-go="book:'+e.book+'">View Book</button></div>'}).join('')+'</div></div>';
}
function viewProfile(){viewDashboard()}

/* ================= NEW VIEWS: author acquisition & network ================= */
function faqHTML(items){
 return items.map(function(x){return '<details class="faq"><summary>'+x[0]+'</summary><p>'+x[1]+'</p></details>'}).join('');}
function viewGetFeatured(){
 app.innerHTML=pagehero('For Authors · Get Featured','Get Your Book Featured','Put your book in front of readers who gather for great stories — interviews, spotlights, book clubs and the Sunday Reading Letter.')+
 '<div class="wrap"><div class="grid3" style="margin-bottom:30px">'+
 [['🎙','Flagship Interview','A researched conversation about your book, your themes and your story — live and on demand.'],
  ['📚','Directory & Clubs','A permanent author profile, your book in our collection, and introductions to our book clubs.'],
  ['✦','The Featured Badge','The “As Featured on DAMGREATBRAND Book Radio” badge for your website, book and socials.']]
 .map(function(x){return '<article class="card"><div style="font-size:30px" aria-hidden="true">'+x[0]+'</div><h3>'+x[1]+'</h3><p>'+x[2]+'</p></article>'}).join('')+'</div>'+
 '<div class="panel"><h2>How it works</h2><div class="steps"><span class="on">1 · Apply</span><span>2 · Editorial review</span><span>3 · Schedule your session</span><span>4 · Feature published</span></div>'+
 '<p style="color:var(--mut);line-height:1.7">Tell us about your book below. Our editors review every application; approved authors are scheduled for a spotlight or interview and receive the featured badge once published. Paid placements, where offered, are always labelled.</p>'+
 '<form class="grid" id="featureForm" novalidate>'+
 field('Author name *','author','text','Your full name',true)+field('Email *','email','email','you@example.com',true)+
 field('Book title *','title','text','Title of your book',true)+
 '<label class="field"><span>Genre *</span><select name="genre" required><option value="">Choose a genre</option>'+
 uniq(BOOKS.map(function(b){return b.genre}).concat(['Nonfiction','Children’s','Young Adult','Other'])).map(function(g){return '<option>'+g+'</option>'}).join('')+'</select></label>'+
 '<label class="field full"><span>About your book *</span><textarea name="about" required placeholder="What is it about, and who is it for?"></textarea></label>'+
 field('Buy / read link','buylink','url','https://…')+
 '<label class="field"><span>Feature type</span><select name="ftype"><option>Author Spotlight interview</option><option>Book Chat discussion</option><option>Live reading</option><option>Book trailer feature</option><option>Magazine feature</option></select></label>'+
 '<div class="full"><p class="formerr" id="featureErr" role="alert"></p><button class="btn gold" type="submit">Apply to Be Featured</button></div></form>'+
 '<div id="featureDone"></div></div>'+
 '<h2 style="margin:36px 0 18px">Frequently Asked Questions</h2>'+
 faqHTML([['Does it cost anything to apply?','Applying and editorial review are free. Optional promotional services are quoted individually and always labelled as paid placements.'],
  ['Do I keep my rights?','Always. Featuring your book grants us only permission to discuss and promote it; your rights remain entirely yours.'],
  ['How long does review take?','We aim to respond to every application. Timelines are confirmed by email once your book enters the review queue.'],
  ['Can publishers apply for their authors?','Yes — publishers can apply here or through the Publishers page, and manage campaigns from the Publisher Dashboard.']])+
 '</div>';
 document.getElementById('featureForm').onsubmit=function(e){
  e.preventDefault();var f=e.target;var err=document.getElementById('featureErr');
  var req=['author','title','genre','about'];
  for(var i=0;i<req.length;i++){if(!f[req[i]].value.trim()){err.textContent='Please complete the required field: '+req[i]+'.';f[req[i]].focus();return}}
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.value)){err.textContent='Please enter a valid email address.';f.email.focus();return}
  err.textContent='';
  var sub={id:'sub'+Date.now(),author:f.author.value.trim(),email:f.email.value.trim(),title:f.title.value.trim(),genre:f.genre.value,status:'Submitted',when:'Just now',topic:f.ftype.value};
  state.submissions.unshift(sub);
  document.getElementById('featureDone').innerHTML='<div class="success" style="margin-top:20px"><strong>Application received.</strong> “'+esc(sub.title)+'” is in the editorial queue for a '+esc(f.ftype.value.toLowerCase())+'.'+stepsHTML(sub.status)+
  '<div class="btnrow"><button class="btn small" data-go="author-dash">Track in Author Dashboard</button><button class="btn small light" data-go="book-interview">Book Your Session</button></div></div>';
  toast('Feature application received');};}
function viewBookInterview(){
 var formats=[['Author Spotlight','Our flagship interview: your book, your story, your themes — researched and warmly hosted.'],
  ['Book Chat','A focused discussion of one book with readers asking questions live.'],
  ['Trailer Feature','Your book trailer premiered to our audience with an author introduction.'],
  ['Live Reading','Read from your book live, with audience response and discussion.'],
  ['Publisher Showcase','A publisher presents a season of titles with author appearances.']];
 app.innerHTML=pagehero('For Authors · Book a Broadcast','Book an Interview or Broadcast','Choose a format, tell us when suits you, and our producers will confirm your session.')+
 '<div class="wrap"><div class="steps"><span class="on">1 · Choose a format</span><span>2 · Pick a preferred time</span><span>3 · Producer confirmation</span></div>'+
 '<div class="grid3" style="margin:22px 0 28px" id="formatGrid">'+formats.map(function(x,i){
  return '<article class="card"><h3>'+x[0]+'</h3><p>'+x[1]+'</p><div class="foot"><button class="btn small '+(i===0?'gold':'light')+'" data-format="'+esc(x[0])+'">Choose '+x[0]+'</button></div></article>'}).join('')+'</div>'+
 '<div class="panel"><h2>Request Your Session</h2><form class="grid" id="interviewForm" novalidate>'+
 field('Your name *','name','text','Full name',true)+field('Email *','email','email','you@example.com',true)+
 field('Book title *','title','text','Title of your book',true)+
 '<label class="field"><span>Format *</span><select name="format" id="formatSel">'+formats.map(function(x){return '<option>'+x[0]+'</option>'}).join('')+'</select></label>'+
 field('Preferred date *','date','date','',true)+
 '<label class="field"><span>Preferred time *</span><input type="time" name="time" required></label>'+
 '<label class="field"><span>Your timezone *</span><select name="tz">'+['Africa/Lagos','Europe/London','Europe/Dublin','America/New_York','America/Chicago','America/Los_Angeles','Asia/Dubai','Asia/Kolkata','Asia/Tokyo','Australia/Sydney'].map(function(z){return '<option>'+z+'</option>'}).join('')+'</select></label>'+
 '<label class="field full"><span>What would you love to discuss?</span><textarea name="notes" placeholder="Themes, stories, questions you hope we ask…"></textarea></label>'+
 '<div class="full"><p class="formerr" id="interviewErr" role="alert"></p><button class="btn gold" type="submit">Request Session</button></div></form>'+
 '<div id="interviewDone"></div></div></div>';
 document.querySelectorAll('[data-format]').forEach(function(b){b.onclick=function(){
  document.getElementById('formatSel').value=b.dataset.format;
  document.querySelectorAll('[data-format]').forEach(function(x){x.className='btn small '+(x===b?'gold':'light')});
  toast(b.dataset.format+' selected');};});
 document.getElementById('interviewForm').onsubmit=function(e){
  e.preventDefault();var f=e.target;var err=document.getElementById('interviewErr');
  if(!f.name.value.trim()||!f.title.value.trim()||!f.date.value||!f.time.value){err.textContent='Please complete your name, book title, preferred date and time.';return}
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.value)){err.textContent='Please enter a valid email address.';return}
  err.textContent='';
  document.getElementById('interviewDone').innerHTML='<div class="success" style="margin-top:20px"><strong>Session requested.</strong> '+esc(f.format.value)+' for “'+esc(f.title.value)+'” on '+esc(f.date.value)+' at '+esc(f.time.value)+' ('+esc(f.tz.value.replace(/_/g,' '))+'). A producer will confirm by email to '+esc(f.email.value)+'.</div>';
  toast('Broadcast request received');};}
var SERVICES=[
 ['profile','Premium Author Profile','A rich, permanent author page in our directory: biography, books, interviews, events and reader follows — presented with the care your work deserves.'],
 ['aplus','A+ Content','Enhanced book pages with editorial copy, imagery and reading-group material that helps readers choose your book with confidence.'],
 ['social','Social Promotion','Coordinated promotion across Book Radio channels around your feature, launch or event — always honestly labelled.'],
 ['trailers','Book Trailers','Short, cinematic trailers for your book, premiered on Book Radio and ready to share everywhere.'],
 ['screenplay','Screenplay & Story Consulting','Story and adaptation consulting for authors developing their work for screen or stage, with experienced editorial guidance.']];
function viewAuthorServices(tab){
 var active=tab||state.serviceTab||'profile';state.serviceTab=active;
 var svc=null;SERVICES.forEach(function(s){if(s[0]===active)svc=s});if(!svc)svc=SERVICES[0];
 app.innerHTML=pagehero('For Authors · Author Services','Author Services','Professional support for authors at every stage — enquire for a tailored quote. No prices are listed because every book is different.')+
 '<div class="wrap"><div class="pillnav">'+SERVICES.map(function(s){
  return '<button class="'+(s[0]===svc[0]?'active':'')+'" data-go="author-services:'+s[0]+'">'+s[1]+'</button>'}).join('')+'</div>'+
 '<div class="split" style="align-items:start"><div class="panel"><h2>'+svc[1]+'</h2>'+
 '<p style="color:var(--mut);font-size:18px;line-height:1.75">'+svc[2]+'</p>'+
 '<ul class="checklist"><li>Tailored to your book, genre and goals</li><li>Clear scope and timeline before any commitment</li><li>Paid promotion always labelled to readers</li><li>You keep all rights to your work</li></ul>'+
 '<div class="btnrow" style="margin-top:20px"><button class="btn gold" data-go="contact:partnerships">Enquire About '+svc[1]+'</button>'+
 '<button class="btn light" data-go="get-featured">Get Featured First</button></div></div>'+
 '<div class="panel"><h2>All services</h2>'+SERVICES.map(function(s){
  return '<div class="schedrow"><div><strong>'+s[1]+'</strong></div><button class="btn small light" data-go="author-services:'+s[0]+'">View</button></div>'}).join('')+
 '<p style="color:var(--mut);line-height:1.65">Not sure what your book needs? Write to the partnerships desk and tell us where you are in your journey.</p></div></div></div>';}
function viewBookChat(){
 var b=byId(BOOKS,'b8');
 app.innerHTML=pagehero('Programming · Book Chat','Book Chat: Pride and Prejudice','One book, one live conversation. Our current Book Chat title is Jane Austen’s Pride and Prejudice — read along free, then join the discussion.')+
 '<div class="wrap"><div class="grid2" style="align-items:start"><div class="panel">'+
 '<img class="detailcover" src="'+b.cover+'" alt="Cover of Pride and Prejudice" style="max-height:380px">'+
 '<h2 style="margin:20px 0 8px">Pride and Prejudice</h2><p style="color:var(--mut);line-height:1.7">'+esc(b.desc)+'</p>'+
 '<div class="btnrow"><a class="btn gold" href="'+b.read+'" target="_blank" rel="noopener">Read Free on Gutenberg ↗</a>'+
 '<button class="btn light" data-go="live">▶ Join Live</button></div>'+
 '<h3 style="margin-top:26px">Discussion prompts</h3><ul class="checklist">'+
 ['Is Elizabeth’s prejudice or Darcy’s pride the bigger obstacle?','What does Austen’s irony reveal that straight narration could not?','Which Bennet sister would thrive in 2026 — and why?']
 .map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul></div>'+
 '<div class="panel chat"><h2>Reader Discussion</h2>'+
 '<div class="chatlog" id="bookChatLog">'+(state.bookChat.length?state.bookChat.map(chatMsg).join(''):
  '<div class="empty"><p style="margin:0">No comments yet — start the conversation.</p></div>')+'</div>'+
 '<form class="chatform" id="bookChatForm"><input type="text" id="bookChatInput" placeholder="Share your thought on the book…" aria-label="Your comment" maxlength="400">'+
 '<button class="btn gold" type="submit">Post</button></form>'+
 '<p style="color:var(--mut);font-size:14px">Comments post in this page and are moderated in production. Be kind; spoilers beyond Chapter 10 need a warning.</p></div></div></div>';
 document.getElementById('bookChatForm').onsubmit=function(e){
  e.preventDefault();var inp=document.getElementById('bookChatInput');var v=inp.value.trim();if(!v)return;
  state.bookChat.push({name:state.user?state.user.name:'Guest reader',text:v,when:'now'});
  document.getElementById('bookChatLog').innerHTML=state.bookChat.map(chatMsg).join('');
  var log=document.getElementById('bookChatLog');log.scrollTop=log.scrollHeight;inp.value='';};}
function viewTrailers(){
 app.innerHTML=pagehero('For Authors · Book Trailers','Book Trailers','Short films for great books. Our trailer showcase opens with the first featured authors — yours could premiere here.')+
 '<div class="wrap"><div class="grid3">'+['b10','b11','b12'].map(function(id){var b=byId(BOOKS,id);
  return '<article class="card"><img class="coverimg" src="'+b.cover+'" alt="Cover of '+esc(b.title)+'">'+
  '<p class="kicker">Trailer concept · '+esc(b.genre)+'</p><h3>'+esc(b.title)+'</h3>'+
  '<p>A trailer treatment for this classic is in development with our media desk.</p>'+
  '<p><span class="status warn">Showcase placeholder</span></p>'+
  '<div class="foot"><button class="btn small gold" data-go="book:'+b.id+'">View Book</button></div></article>'}).join('')+'</div>'+
 '<div class="promo"><p class="eyebrow">For Authors</p><h2>YOUR BOOK, ON SCREEN</h2>'+
 '<p>Commission a book trailer and premiere it to Book Radio readers, book clubs and reading hubs.</p>'+
 '<div class="btnrow"><button class="btn gold" data-go="author-services:trailers">Trailer Services</button>'+
 '<button class="btn ghost" data-go="contact:partnerships">Enquire</button></div></div></div>';}
function viewArticle(id){
 var n=byId(NEWS,id)||NEWS[0];var b=byId(BOOKS,n.book);
 app.innerHTML='<div class="wrap" style="padding-top:36px"><article class="article">'+
 '<p class="crumbs"><button data-go="home">Home</button> › <button data-go="news">Magazine</button> › '+esc(n.kicker)+'</p>'+
 '<p class="eyebrow" style="color:#8a6a25">'+esc(n.kicker)+'</p><h1>'+esc(n.title)+'</h1>'+
 '<p class="subtitle">'+esc(n.desc)+'</p>'+
 '<p style="color:var(--mut);font-size:16px">By the DAMGREATBRAND Editorial Desk · December 2026 · 4 min read</p>'+
 '<img class="detailcover" src="'+b.cover+'" alt="Cover of '+esc(b.title)+' (Project Gutenberg)" style="max-height:440px;margin:18px 0">'+
 '<div class="takeaways"><h3 style="margin-top:0">Key Takeaways</h3><ul>'+
 '<li>The story behind “'+esc(b.title)+'” by '+esc(authorName(b.author))+', and why it still matters.</li>'+
 '<li>How Book Radio is featuring it in readings, discussions and book clubs.</li>'+
 '<li>Where to read the full text free, legally, today.</li></ul></div>'+
 '<div class="toc" style="margin-top:22px"><h3 style="margin-top:0">In this article</h3>'+
 '<a href="#art-story">The story</a><a href="#art-why">Why it endures</a><a href="#art-read">Read it free</a><a href="#art-faq">Questions</a></div>'+
 '<h2 id="art-story">The Story</h2><p>'+esc(n.body)+'</p>'+
 '<div class="pullquote">“'+esc(n.desc)+'”</div>'+
 '<h2 id="art-why">Why It Endures</h2><p>Great books survive because each generation finds its own questions in them. Our programmes return to “'+esc(b.title)+'” because readers keep asking for it — in book clubs, in the Sunday Reading Letter, and in live discussion. That living conversation, not nostalgia, is what keeps a classic alive.</p>'+
 '<div class="panel"><h3 style="margin-top:0">Hear it on Book Radio</h3><p style="color:var(--mut);line-height:1.65">Readings and discussions of this title are in our programme concepts, with dates to be announced.</p>'+
 '<div class="btnrow"><button class="btn small gold" data-go="live">▶ Listen Live</button><button class="btn small light" data-go="episodes">Episode Concepts</button></div></div>'+
 '<h2 id="art-read">Read It Free</h2><p>“'+esc(b.title)+'” is public domain in the USA and free to read in full on Project Gutenberg.</p>'+
 '<ul class="checklist"><li>Full text, free and legal</li><li>Multiple formats for every device</li><li>Source linked on our book page</li></ul>'+
 '<div class="btnrow"><a class="btn gold" href="'+b.read+'" target="_blank" rel="noopener">Read on Project Gutenberg ↗</a>'+
 '<button class="btn light" data-go="book:'+b.id+'">View Book Page</button></div>'+
 '<h2 id="art-faq">Questions</h2>'+
 faqHTML([['Is the book really free to read?','Yes. It is public domain in the USA; Project Gutenberg provides the full text at no cost.'],
  ['Can my book club read along?','Absolutely — join a club from our Community page and read the same edition together.'],
  ['I am a living author. Can I be featured like this?','Yes. Apply through Get Featured and our editors will review your book.']])+
 '<p style="margin-top:30px"><button class="btn light" data-go="news">← Back to the Magazine</button></p>'+
 '</article></div>';}
function viewMediaKit(){
 app.innerHTML=pagehero('Network · Media Kit','Media Kit','Everything partners, press and advertisers need to know about DAMGREATBRAND Book Radio — honestly stated.')+
 '<div class="wrap"><div class="grid2" style="align-items:start"><div class="panel"><h2>Who we are</h2>'+
 '<p style="color:var(--mut);line-height:1.75">Book Radio is DAMGREATBRAND’s literary broadcasting network: live radio and video programmes, classic readings, author interviews, a magazine, book clubs and proposed founding reading hubs in Lagos, Osogbo, Accra, London, Edinburgh, Dublin, New York, Baltimore and Boston.</p>'+
 '<h3>Formats</h3><ul class="checklist"><li>Classics Spotlight — flagship readings</li><li>Author Spotlight &amp; Book Chat interviews</li><li>Book Club Live — global reading groups</li><li>Poetry Hour, Literary Conversations, Behind the Book</li><li>The Sunday Reading Letter newsletter</li></ul></div>'+
 '<div class="panel"><h2>Audience, honestly</h2>'+
 '<p style="color:var(--mut);line-height:1.75">We are a young, growing network and we report only what we can verify: '+BOOKS.length+' classics, '+AUTHORS.length+' classic authors, '+SHOWS.length+' programmes, '+EPISODES.length+' planned reading concepts, '+CLUBS.length+' book clubs and '+HUBS.length+' proposed founding hubs. Verified audience figures will be published here as measurement connects — we do not inflate.</p>'+
 '<h3>How to book</h3><p style="color:var(--mut);line-height:1.75">Authors apply via Get Featured; publishers and partners write to the partnerships desk; press enquiries go to the press desk.</p>'+
 '<div class="btnrow"><button class="btn gold" data-go="get-featured">Get Featured</button>'+
 '<button class="btn light" data-go="contact:press">Press Desk</button>'+
 '<button class="btn light" id="printKit">Print / Save Summary</button></div>'+
 '<p style="color:var(--mut);font-size:14px">Use your browser’s print dialog to save this page as a PDF summary.</p></div></div></div>';
 document.getElementById('printKit').onclick=function(){toast('Use your browser menu to print or save this media kit as PDF');};}
function viewCommunity(){
 app.innerHTML=pagehero('Network · Community','The Reading Community','Book clubs, reading hubs, events and discussion — the people who make Book Radio a room, not just a station.')+
 '<div class="wrap"><h2 style="margin-top:0">Book Clubs</h2><div class="grid4">'+CLUBS.map(function(c){
   var b=byId(BOOKS,c.book);
   return '<article class="card"><img class="coverimg" src="'+b.cover+'" alt="Cover of '+esc(b.title)+'">'+
   '<p class="kicker">'+c.privacy+' club · now reading</p><h3>'+c.name+'</h3>'+
   '<p>“'+esc(b.title)+'” by '+esc(authorName(b.author))+'</p><p>'+c.desc+'</p>'+
   '<div class="foot"><button class="btn small gold" data-join="'+c.id+'">'+(state.joined[c.id]?'Joined ✓':'Join Club')+'</button>'+
   '<button class="btn small light" data-go="book:'+c.book+'">View Book</button></div></article>'}).join('')+'</div>'+
 '<h2 style="margin:40px 0 18px">Reading Hubs</h2><div class="grid3">'+HUBS.map(function(h){
   return '<article class="card"><p class="kicker">'+esc(h.region)+'</p><h3>'+esc(h.city)+', '+esc(h.country)+'</h3><p>'+esc(h.desc)+'</p>'+
   '<p style="color:var(--mut)">Local time: <strong data-hubtime data-tz="'+h.tz+'">—</strong></p></article>'}).join('')+'</div>'+
 '<div class="grid2" style="align-items:start;margin-top:36px"><div class="panel"><h2>Upcoming Sessions</h2>'+
 EVENTS.map(function(ev){return '<div class="schedrow"><div><strong>'+esc(ev.title)+'</strong><br><small style="color:var(--mut)">'+esc(ev.type)+' · date to be announced</small></div>'+
 '<button class="btn small light" data-remind="'+ev.id+'">'+(state.reminders[ev.id]?'Registered ✓':'Register Interest')+'</button></div>'}).join('')+'</div>'+
 '<div class="panel chat"><h2>Community Discussion</h2>'+
 '<div class="chatlog" id="commLog">'+(state.community.length?state.community.map(chatMsg).join(''):
  '<div class="empty"><p style="margin:0">No posts yet — introduce yourself and your current read.</p></div>')+'</div>'+
 '<form class="chatform" id="commForm"><input type="text" id="commInput" placeholder="Say hello to the community…" aria-label="Community post" maxlength="400">'+
 '<button class="btn gold" type="submit">Post</button></form>'+
 '<p style="color:var(--mut);font-size:14px">Posts appear in this page; production discussion adds accounts and moderation.</p></div></div></div>';
 updateHubTimes();
 document.getElementById('commForm').onsubmit=function(e){
  e.preventDefault();var inp=document.getElementById('commInput');var v=inp.value.trim();if(!v)return;
  state.community.push({name:state.user?state.user.name:'Guest reader',text:v,when:'now'});
  document.getElementById('commLog').innerHTML=state.community.map(chatMsg).join('');
  var log=document.getElementById('commLog');log.scrollTop=log.scrollHeight;inp.value='';};}
function viewPartners(){
 app.innerHTML=pagehero('Network · Partners','Partner With Book Radio','Retailers, audio platforms and community organizations — help great books find their readers.')+
 '<div class="wrap"><div class="grid3" style="margin-bottom:28px">'+
 [['Booksellers & Retailers','Reading lists, club picks and featured titles that send readers to your shelves.'],
  ['Audio & Podcast Platforms','Distribution partnerships as our podcast feeds open across major platforms.'],
  ['Community & Festivals','Book clubs, libraries, schools and literary festivals co-hosting sessions and events.']]
 .map(function(x){return '<article class="card"><h3>'+x[0]+'</h3><p>'+x[1]+'</p></article>'}).join('')+'</div>'+
 '<div class="panel"><h2>Partner Enquiry</h2><form class="grid" id="partnerForm" novalidate>'+
 field('Organization *','org','text','Organization name',true)+field('Contact name *','contact','text','Your name',true)+
 field('Work email *','email','email','you@organization.com',true)+
 '<label class="field"><span>Partner type</span><select name="ptype"><option>Bookseller / Retailer</option><option>Audio / Podcast platform</option><option>Community / Festival</option><option>Publisher</option><option>Other</option></select></label>'+
 '<label class="field full"><span>How would you like to work together? *</span><textarea name="message" required placeholder="Tell us about your audience and ideas…"></textarea></label>'+
 '<div class="full"><p class="formerr" id="partnerErr" role="alert"></p><button class="btn gold" type="submit">Send Enquiry</button></div></form>'+
 '<div id="partnerDone"></div></div></div>';
 document.getElementById('partnerForm').onsubmit=function(e){
  e.preventDefault();var f=e.target;var err=document.getElementById('partnerErr');
  if(!f.org.value.trim()||!f.contact.value.trim()||!f.message.value.trim()){err.textContent='Please complete the required fields.';return}
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.value)){err.textContent='Please enter a valid work email.';return}
  err.textContent='';
  document.getElementById('partnerDone').innerHTML='<div class="success" style="margin-top:20px"><strong>Enquiry received.</strong> Our partnerships desk will reply to '+esc(f.email.value)+'.</div>';
  toast('Partner enquiry received');};}
function viewPress(){
 app.innerHTML=pagehero('Network · Press & Latest Updates','Press Room','Announcements and updates from DAMGREATBRAND Book Radio.')+
 '<div class="wrap"><div class="grid2" style="align-items:start"><div>'+
 '<article class="card" style="margin-bottom:18px"><p class="kicker">Launch update · December 2026</p>'+
 '<h3>Book Radio opens its classics shelf</h3>'+
 '<p>DAMGREATBRAND Book Radio launches with '+BOOKS.length+' verified public-domain classics by '+AUTHORS.length+' authors sourced from Project Gutenberg, '+SHOWS.length+' programmes, book clubs and proposed founding reading hubs from Lagos and Osogbo to London and New York. Author features, interviews and the Sunday Reading Letter are now open for applications.</p>'+
 '<div class="foot"><button class="btn small gold" data-go="books">Browse the Shelf</button>'+
 '<button class="btn small light" data-go="get-featured">Author Applications</button></div></article>'+
 '<article class="card"><p class="kicker">December 2026</p><h3>Best Classic of the Year voting opens</h3>'+
 '<p>Readers vote for Book Radio’s Best Classic of 2026 from nine titles on our shelf. Voting closes 31 December 2026.</p>'+
 '<div class="foot"><button class="btn small gold" data-go="home">Vote on the Homepage</button></div></article></div>'+
 '<div class="panel"><h2>Media Contact</h2>'+
 '<p style="color:var(--mut);line-height:1.7">Press enquiries, interview requests and media-kit questions go to our press desk. Official contact details are being confirmed and will be published here; until then, write through the contact form and choose “Press”.</p>'+
 '<div class="btnrow"><button class="btn gold" data-go="contact:press">Contact the Press Desk</button>'+
 '<button class="btn light" data-go="media-kit">Media Kit</button></div></div></div></div>';}
function viewHosts(){
 app.innerHTML=pagehero('Live Radio · Meet Our Hosts','Meet Our Hosts','The voices of Book Radio. Host appointments are being confirmed programme by programme — names will be announced here.')+
 '<div class="wrap"><div class="grid3">'+SHOWS.map(function(s){
  return '<article class="card" style="text-align:center"><div class="avatar" style="background:var(--navy);margin:0 auto 12px" aria-hidden="true">?</div>'+
  '<p class="kicker">'+esc(s.genre)+' · '+esc(s.slot)+'</p><h3>'+esc(s.name)+'</h3>'+
  '<p class="kicker">Host to be announced</p><p>'+esc(s.desc)+'</p>'+
  '<div class="foot" style="justify-content:center;display:flex;gap:8px;flex-wrap:wrap"><button class="btn small gold" data-go="show:'+s.id+'">View Show</button>'+
  '<button class="btn small light" data-follow-show="'+s.id+'">'+(state.follows[s.id]?'Following ✓':'Follow')+'</button></div></article>'}).join('')+'</div>'+
 '<p style="text-align:center;margin-top:28px"><button class="btn gold" data-go="contact:partnerships">Interested in Hosting?</button></p></div>';}
function viewSearchResults(q){
 var query=(q||state.searchQuery||'').trim();
 var hits=query?searchIndex().filter(function(x){
  return (x.label+' '+x.sub+' '+x.cat).toLowerCase().indexOf(query.toLowerCase())>=0}):[];
 var cats=['Author','Book','Show','Episode','Event','Article'];
 app.innerHTML=pagehero('Search','Search Results',query?'Results for “'+esc(query)+'” across books, authors, shows, episodes and articles.':'Search books, authors, shows, episodes and articles.')+
 '<div class="wrap"><form id="searchPageForm" style="display:flex;gap:10px;max-width:640px;margin-bottom:28px">'+
 '<input type="search" id="searchPageInput" value="'+esc(query)+'" placeholder="Search Book Radio…" aria-label="Search Book Radio" style="flex:1">'+
 '<button class="btn gold" type="submit">Search</button></form>'+
 (query?(hits.length?cats.map(function(cat){
   var list=hits.filter(function(h){return h.cat===cat});if(!list.length)return '';
   return '<h2 style="margin:28px 0 14px">'+cat+'s</h2><div class="grid3">'+list.map(function(h){
    return '<article class="card"><p class="kicker">'+h.cat+'</p><h3>'+esc(h.label)+'</h3><p>'+esc(h.sub)+'</p>'+
    '<div class="foot"><button class="btn small gold" data-go="'+h.go+'">Open</button></div></article>'}).join('')+'</div>'}).join('')
  :'<div class="empty"><h2 style="margin-top:0">No matches for “'+esc(query)+'”</h2><p>Try an author, book or show name — or browse the shelf.</p><button class="btn gold" data-go="books">Browse Books</button></div>')
 :'<div class="empty"><p style="margin:0">Type a title, author, show or topic to search.</p></div>')+'</div>';
 document.getElementById('searchPageForm').onsubmit=function(e){
  e.preventDefault();state.searchQuery=document.getElementById('searchPageInput').value.trim();
  viewSearchResults(state.searchQuery);};}
function legalPage(kind){
 var privacy=kind==='privacy';
 app.innerHTML=pagehero(privacy?'Privacy':'Terms',privacy?'Privacy Policy':'Terms of Use',
  privacy?'How Book Radio handles your information.':'The terms that govern using Book Radio.')+
 '<div class="wrap"><div class="article">'+
 (privacy?
 '<h2>What we collect</h2><p>When accounts, memberships and newsletters connect in production, we collect only what is needed to run the service: your name and email, your preferences, and listening activity for recommendations and honest audience measurement.</p>'+
 '<h2>What we never do</h2><p>We never sell your personal information. We never store raw card details — payments run through Stripe and/or Paystack. Demo forms on this preview record entries in your browser session only.</p>'+
 '<h2>Your controls</h2><p>Members can manage notification preferences, export their data and delete their account. Newsletter subscribers can unsubscribe in one click.</p>'+
 '<h2>Contact</h2><p>Privacy questions go to the support desk through our contact page. Official contact details will be published there once confirmed.</p>'
 :
 '<h2>Using Book Radio</h2><p>Book Radio is provided by DAMGREATBRAND for personal listening, reading and participation. Programme schedules marked proposed or demo may change; confirmed dates are announced on the site.</p>'+
 '<h2>Content &amp; rights</h2><p>Our classics catalogue is public domain in the USA and sourced from Project Gutenberg. Contemporary authors keep all rights to their work; featuring a book grants us only permission to discuss and promote it. Paid placements are labelled.</p>'+
 '<h2>Community conduct</h2><p>Be kind in chat, clubs and reviews. We moderate for safety and may remove content or accounts that harass others or break the law.</p>'+
 '<h2>Memberships</h2><p>Paid plans, when opened, are billed through Stripe and/or Paystack with clear pricing before purchase. Demo plans on this preview charge nothing.</p>')+
 '<p style="color:var(--mut)">Last updated December 2026. Full legal review completes before production launch.</p>'+
 '<div class="btnrow"><button class="btn light" data-go="'+(privacy?'terms':'privacy')+'">'+(privacy?'Terms of Use':'Privacy Policy')+'</button>'+
 '<button class="btn light" data-go="contact:support">Contact Support</button></div>'+
 '</div></div>';}

/* ================= NAV / ROUTER ================= */
var app=document.getElementById('app');
var NAV_GROUPS=[
 ['Home',[['home','Homepage','Start here: live radio, classics and features'],['news','Featured Stories','Classics features from the magazine'],['press','Latest Updates','Announcements from the press room']]],
 ['Live Radio',[['live','Listen Live','The Book Radio stream, around the clock'],['schedule','Upcoming Sessions','Weekly programming in your timezone'],['episodes','Recent Episodes','Classic readings and discussions'],['hosts','Meet Our Hosts','The voices of Book Radio']]],
 ['Programming',[['shows','Literary Conversations','Our eight flagship programmes'],['episodes','Author Interviews & Episodes','Readings and discussions of great work'],['book-chat','Book Chat','One book, one live conversation'],['book-interview','Book a Broadcast','Request an interview or live session'],['events','Upcoming Events','Reading sessions and book-club nights']]],
 ['Library',[['books','Book Collection','Fifteen verified public-domain classics'],['books','Featured Books','This month’s editorial picks'],['authors','Author Directory','Ten great classic authors'],['community','Reader Reviews & Clubs','Reviews, clubs and discussion']]],
 ['For Authors',[['for-authors','Submit Your Book','Send your book for editorial review'],['get-featured','Get Featured','Interviews, spotlights and the featured badge'],['book-interview','Book an Interview','Choose a format and a time that suits you'],['author-services','Author Services','Profiles, A+ content, trailers and consulting'],['news','Editorial & Magazine','Features and craft essays'],['trailers','Book Trailers','Your book, on screen']]],
 ['About',[['about','Our Story','How Book Radio began'],['about','Mission','What we are building and why'],['community','Team & Community','The people and hubs behind the programmes'],['about','Editorial Approach','Our standards, labelling and sources']]],
 ['Contact',[['contact:editorial','Editorial','Submissions and magazine pitches'],['contact:support','Support','Membership and listening help'],['contact:partnerships','Partnerships','Publishers, retailers and festivals'],['contact:press','Press','Media enquiries']]]];
document.getElementById('mainnav').innerHTML=NAV_GROUPS.map(function(g){
 return '<div class="navitem"><button class="navlink" aria-haspopup="true" aria-expanded="false">'+g[0]+' <span aria-hidden="true">▾</span></button>'+
 '<div class="dropdown">'+g[1].map(function(x){
  return '<button data-go="'+x[0]+'"><b>'+x[1]+'</b><small>'+x[2]+'</small></button>'}).join('')+'</div></div>'}).join('');
document.querySelectorAll('#mainnav .navitem > .navlink').forEach(function(btn){
 btn.onclick=function(){
  var item=btn.parentElement;var was=item.classList.contains('open');
  document.querySelectorAll('#mainnav .navitem').forEach(function(x){x.classList.remove('open');
   x.querySelector('.navlink').setAttribute('aria-expanded','false')});
  if(!was){item.classList.add('open');btn.setAttribute('aria-expanded','true')}};});
document.addEventListener('click',function(e){
 if(!e.target.closest('#mainnav'))document.querySelectorAll('#mainnav .navitem').forEach(function(x){x.classList.remove('open')});});
document.getElementById('mega').innerHTML='<div class="mega-grid">'+NAV_GROUPS.map(function(g){
 return '<div><h3>'+g[0]+'</h3>'+g[1].map(function(x){
  return '<button data-go="'+x[0]+'">'+x[1]+'<small>'+x[2]+'</small></button>'}).join('')+'</div>'}).join('')+
 '<div><h3>Dashboards</h3>'+[['dashboard','My Dashboard','Follows, saves and reminders'],['author-dash','Author Dashboard','Submissions and analytics'],['host-dash','Host Dashboard','Shows and show notes'],['publisher-dash','Publisher Dashboard','Campaigns and catalogue'],['admin','Admin Dashboard','Network control and integrations']].map(function(x){
  return '<button data-go="'+x[0]+'">'+x[1]+'<small>'+x[2]+'</small></button>'}).join('')+'</div></div>';
function megaBtn(x){return '<button data-go="'+x[0]+'">'+x[1]+'</button>'}
var BOTTOM=[['home','⌂','Home'],['live','▶','Live'],['discover','◎','Discover'],['library','▤','Library'],['profile','◉','Profile']];
document.getElementById('bottomnav').innerHTML=BOTTOM.map(function(b){return '<button data-go="'+b[0]+'"><span aria-hidden="true">'+b[1]+'</span>'+b[2]+'</button>'}).join('');
var ROUTES={home:viewHome,live:viewLive,'live-video':viewLiveVideo,shows:viewShows,schedule:viewSchedule,
 authors:viewAuthors,books:viewBooks,episodes:viewEpisodes,events:viewEvents,clubs:viewClubs,news:viewNews,
 'for-authors':viewForAuthors,'for-publishers':viewForPublishers,membership:viewMembership,about:viewAbout,
 contact:viewContact,login:function(){authView('login')},signup:function(){authView('signup')},
 dashboard:viewDashboard,'author-dash':viewAuthorDash,'host-dash':viewHostDash,'publisher-dash':viewPublisherDash,
 admin:viewAdmin,discover:viewDiscover,library:viewLibrary,profile:viewProfile,
 'get-featured':viewGetFeatured,'book-interview':viewBookInterview,'book-chat':viewBookChat,
 trailers:viewTrailers,'media-kit':viewMediaKit,community:viewCommunity,partners:viewPartners,
 press:viewPress,hosts:viewHosts,search:function(){viewSearchResults(state.searchQuery)},
 privacy:function(){legalPage('privacy')},terms:function(){legalPage('terms')}};
function go(route){
 state.route=route;
 document.getElementById('mega').classList.remove('open');
 document.getElementById('burger').setAttribute('aria-expanded','false');
 document.getElementById('searchModal').classList.remove('open');
 var parts=route.split(':');
 if(parts[0]==='show')viewShow(parts[1]);
 else if(parts[0]==='author')viewAuthor(parts[1]);
 else if(parts[0]==='book')viewBook(parts[1]);
 else if(parts[0]==='article')viewArticle(parts[1]);
 else if(parts[0]==='contact')viewContact(parts[1]);
 else if(parts[0]==='author-services')viewAuthorServices(parts[1]);
 else (ROUTES[route]||viewHome)();
 document.querySelectorAll('#mainnav .navitem').forEach(function(x){x.classList.remove('open')});
 document.querySelectorAll('#bottomnav button').forEach(function(b){b.classList.toggle('active',b.dataset.go===route)});
 syncPlayButtons();
 window.scrollTo({top:0,behavior:'instant'});
}
document.addEventListener('click',function(e){
 var t=e.target.closest('[data-go],[data-follow],[data-follow-show],[data-save],[data-remind],[data-join],[data-plan],[data-play-ep],[data-toggle-play],[data-react],[data-article],[data-sub-next],[data-sub-reject]');
 if(!t)return;
 if(t.dataset.go){go(t.dataset.go);return}
 if(t.dataset.togglePlay!==undefined&&t.hasAttribute('data-toggle-play')){togglePlay();return}
 if(t.dataset.follow){var id=t.dataset.follow;state.follows[id]=!state.follows[id];toast(state.follows[id]?'Following '+authorName(id):'Unfollowed '+authorName(id));go(state.route);return}
 if(t.dataset.followShow){var sid=t.dataset.followShow;state.follows[sid]=!state.follows[sid];toast(state.follows[sid]?'Following '+showName(sid):'Unfollowed '+showName(sid));go(state.route);return}
 if(t.dataset.save){var vid=t.dataset.save;state.saves[vid]=!state.saves[vid];toast(state.saves[vid]?'Saved to your library':'Removed from library');go(state.route);return}
 if(t.dataset.remind){var rid=t.dataset.remind;state.reminders[rid]=!state.reminders[rid];toast(state.reminders[rid]?'Interest registered — we will announce the date':'Registration removed');go(state.route);return}
 if(t.dataset.join){var cid=t.dataset.join;state.joined[cid]=!state.joined[cid];toast(state.joined[cid]?'Welcome to the club':'Left the club');go(state.route);return}
 if(t.dataset.plan){state.plan=t.dataset.plan;toast(state.plan==='free'?'You are on the Free plan':'Demo plan updated to '+state.plan+' — checkout connects with Stripe/Paystack');go(state.route);return}
 if(t.dataset.playEp){var ep=byId(EPISODES,t.dataset.playEp);setNowPlaying(ep.title,showName(ep.show)+' · featuring '+authorName(ep.guest)+' · “'+bookTitle(ep.book)+'”');if(!state.playing)togglePlay();toast('Demo player: '+ep.title);return}
 if(t.dataset.react){state.reactions[t.dataset.react]++;go(state.route);return}
 if(t.dataset.article){var art=byId(NEWS,t.dataset.article);if(art){openModal('<p class="kicker">'+esc(art.kicker)+'</p><h2>'+esc(art.title)+'</h2><p style="line-height:1.7;color:#444">'+esc(art.body)+'</p><div class="btnrow"><button class="btn gold" data-go="book:'+art.book+'" onclick="closeModal()">View the Book</button><button class="btn light" data-go="news" onclick="closeModal()">Back to Features</button></div>')}return}
 if(t.dataset.subNext){advanceSubmission(t.dataset.subNext);return}
 if(t.dataset.subReject){var s=byId(state.submissions,t.dataset.subReject);if(s){s.status='Rejected';toast('Submission rejected (demo)');go(state.route)}return}
});
function advanceSubmission(id){
 var steps=['Submitted','Under Review','Approved','Scheduled','Published'];
 var s=byId(state.submissions,id);if(!s)return;
 var i=steps.indexOf(s.status);
 if(i<0||i>=steps.length-1){toast('Already published');return}
 s.status=steps[i+1];toast('“'+s.title+'” is now '+s.status);go(state.route);}
document.addEventListener('submit',function(e){
 var f=e.target.closest('[data-newsletter]');
 if(!f)return;
 e.preventDefault();
 var email=f.querySelector('[name=nemail]').value;
 var msg=f.querySelector('.formmsg');
 if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){msg.textContent='Please enter a valid email address.';msg.style.color='var(--red)';return}
 var interests=Array.prototype.map.call(f.querySelectorAll('[name=interest]:checked'),function(c){return c.value});
 msg.style.color='var(--green)';
 msg.textContent='You’re on the list'+(interests.length?' for '+interests.join(', ').toLowerCase():'')+'. A double opt-in confirmation email sends once the email provider is connected.';
 toast('Newsletter signup recorded (demo)');
});
document.getElementById('burger').onclick=function(){
 var m=document.getElementById('mega');var open=m.classList.toggle('open');
 this.setAttribute('aria-expanded',open?'true':'false');this.textContent=open?'✕':'☰';};
function openModal(html){
 document.getElementById('modalbox').innerHTML='<button class="close" onclick="closeModal()" aria-label="Close">✕</button>'+html;
 document.getElementById('modal').classList.add('open');}
function closeModal(){document.getElementById('modal').classList.remove('open')}
document.getElementById('modal').addEventListener('click',function(e){if(e.target===this)closeModal()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){closeModal();document.getElementById('searchModal').classList.remove('open')}});

/* ================= SEARCH ================= */
var searchInput=document.getElementById('searchInput');
function openSearch(){document.getElementById('searchModal').classList.add('open');searchInput.focus();}
function closeSearch(){document.getElementById('searchModal').classList.remove('open');}
document.getElementById('searchToggle').onclick=openSearch;
document.getElementById('searchClose').onclick=closeSearch;
document.getElementById('searchModal').addEventListener('click',function(e){if(e.target===this)closeSearch();});
document.addEventListener('keydown',function(e){
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openSearch();}
 if(e.key==='Enter'&&document.activeElement===searchInput){
  state.searchQuery=searchInput.value.trim();closeSearch();go('search');}});
function searchIndex(){
 var idx=[];
 AUTHORS.forEach(function(a){idx.push({cat:'Author',label:a.name,sub:a.years+' · '+a.genres.join(' · ')+' · '+a.country,go:'author:'+a.id})});
 BOOKS.forEach(function(b){idx.push({cat:'Book',label:b.title,sub:'by '+authorName(b.author)+' · '+b.genre+' · Gutenberg #'+b.gid,go:'book:'+b.id})});
 SHOWS.forEach(function(s){idx.push({cat:'Show',label:s.name,sub:s.genre+' · '+s.slot,go:'show:'+s.id})});
 EPISODES.forEach(function(e){idx.push({cat:'Episode',label:e.title,sub:showName(e.show)+' · '+e.cat,go:'episodes'})});
 EVENTS.forEach(function(ev){idx.push({cat:'Event',label:ev.title,sub:ev.type,go:'events'})});
 NEWS.forEach(function(n){idx.push({cat:'Article',label:n.title,sub:n.kicker+' · Magazine',go:'article:'+n.id})});
 return idx;}
searchInput.addEventListener('input',function(){
 var q=this.value.trim().toLowerCase();var box=document.getElementById('searchResults');
 if(q.length<2){box.innerHTML='';return}
 var hits=searchIndex().filter(function(x){return (x.label+' '+x.sub+' '+x.cat).toLowerCase().indexOf(q)>=0}).slice(0,14);
 var cats=['Author','Book','Show','Episode','Event','Article'];
 box.innerHTML=hits.length?cats.map(function(cat){
  var list=hits.filter(function(h){return h.cat===cat});if(!list.length)return '';
  return '<p class="searchhint" style="margin:12px 0 4px">'+cat+'s</p>'+list.map(function(h){
   return '<button data-go="'+h.go+'" role="option"><small>'+h.cat+'</small>'+esc(h.label)+' — '+esc(h.sub)+'</button>'}).join('')}).join('')
  :'<p class="searchhint">No matches for “'+esc(q)+'”. Try an author, book or show name.</p>';});

/* ================= PLAYER ================= */
var audio=document.getElementById('streamAudio');
var audioCtx=null,demoNodes=null;
document.getElementById('pWave').innerHTML=waveHTML(18);
function setNowPlaying(title,sub){
 document.getElementById('pTitle').textContent=title;
 document.getElementById('pSub').textContent=sub;}
function setStreamSource(){
 var pd=document.getElementById('pDemo');if(pd)pd.style.display=state.streamUrl?'none':'';
 if(state.streamUrl){audio.src=state.streamUrl}else{audio.removeAttribute('src');audio.load()}
 if(state.playing){stopAudio();startAudio();}}
function startDemoTone(){
 try{
  audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)();
  if(audioCtx.state==='suspended')audioCtx.resume();
  var gain=audioCtx.createGain();gain.gain.value=0.0001;
  var vol=document.getElementById('pVol').value/100;
  gain.gain.linearRampToValueAtTime(0.05*vol,audioCtx.currentTime+0.6);
  var filter=audioCtx.createBiquadFilter();filter.type='lowpass';filter.frequency.value=900;
  var oscs=[220,277.18,329.63].map(function(f,i){
   var o=audioCtx.createOscillator();o.type=i?'sine':'triangle';o.frequency.value=f;
   var lfo=audioCtx.createOscillator();lfo.frequency.value=0.08+i*0.05;
   var lfoGain=audioCtx.createGain();lfoGain.gain.value=1.5;
   lfo.connect(lfoGain);lfoGain.connect(o.frequency);lfo.start();
   o.connect(filter);o.start();return o;});
  filter.connect(gain);gain.connect(audioCtx.destination);
  demoNodes={gain:gain,oscs:oscs};
 }catch(e){/* audio unavailable; visual state still updates */}
}
function stopDemoTone(){
 if(!demoNodes)return;
 try{demoNodes.gain.gain.linearRampToValueAtTime(0.0001,audioCtx.currentTime+0.25);
  var nodes=demoNodes;setTimeout(function(){nodes.oscs.forEach(function(o){try{o.stop()}catch(e){}})},350);}catch(e){}
 demoNodes=null;}
function startAudio(){
 if(state.streamUrl){audio.volume=document.getElementById('pVol').value/100;
  var p=audio.play();if(p&&p.catch)p.catch(function(){toast('Stream could not start — check the URL in Admin → Integrations')});}
 else startDemoTone();}
function stopAudio(){try{audio.pause()}catch(e){}stopDemoTone();}
function togglePlay(){
 state.playing=!state.playing;
 if(state.playing){startAudio();toast(state.streamUrl?'Playing live stream':'Demo mode playing — connect a stream in Admin → Integrations')}
 else stopAudio();
 syncPlayButtons();}
function syncPlayButtons(){
 document.getElementById('pPlay').textContent=state.playing?'❚❚':'▶';
 document.getElementById('pPlay').setAttribute('aria-label',state.playing?'Pause live radio':'Play live radio');
 document.getElementById('player').classList.toggle('playing',state.playing);
 var nc=document.getElementById('nowcard');if(nc)nc.classList.toggle('playing',state.playing);
 document.querySelectorAll('[data-toggle-play]').forEach(function(b){
  if(b.classList.contains('bigplay'))b.textContent=state.playing?'❚❚':'▶';});}
document.getElementById('pPlay').onclick=togglePlay;
document.getElementById('pVol').addEventListener('input',function(){
 audio.volume=this.value/100;
 if(demoNodes)demoNodes.gain.gain.value=0.05*(this.value/100);});
document.getElementById('pMute').onclick=function(){
 audio.muted=!audio.muted;
 if(demoNodes)demoNodes.gain.gain.value=audio.muted?0:0.05*(document.getElementById('pVol').value/100);
 this.textContent=audio.muted?'🔇':'🔊';
 this.setAttribute('aria-label',audio.muted?'Unmute':'Mute');};
document.getElementById('pMin').onclick=function(){
 var pl=document.getElementById('player');var min=pl.classList.toggle('min');
 this.textContent=min?'+':'–';
 this.setAttribute('aria-label',min?'Expand player':'Minimize player');
 this.setAttribute('aria-expanded',min?'false':'true');
 toast(min?'Player minimized':'Player expanded');};
document.getElementById('pFav').onclick=function(){
 state.fav=!state.fav;this.textContent=state.fav?'♥':'♡';this.classList.toggle('on',state.fav);
 toast(state.fav?'Program added to favorites':'Removed from favorites');};

/* ================= TICKERS ================= */
setInterval(function(){
 document.querySelectorAll('[data-countdown]').forEach(function(el){
  el.textContent=fmtCountdown(parseInt(el.dataset.countdown,10)-Date.now());});
},1000);
setInterval(function(){updateHubTimes();},1000);

/* ================= INIT ================= */
setNowPlaying(showName(NOW.show)+' — demo stream','Host to be announced · Featured author '+authorName(NOW.guest)+' · “'+bookTitle(NOW.book)+'”');
go('home');

/* The Music Tree (New tab → Music tree).
   Kept apart from index.html so it can grow on its own. The app reads three things from here:

   TREE_REGIONS — the big genres. hue is the region's color (0–360).

   TREE_NODES — one object per node:
     id    never change it once it's live
     r     region id
     n     name. This is all a locked node shows, so keep albums out of it where possible
     k     "entry": always open. "core": the genre's essentials, see below. "christian": an
           offshoot, marked on the map, that never gates anything. Leave out for a normal node
     to    ids this node connects to. The first one is its parent. Connections work both ways, so
           list each one once, on either end
     al    1 to 4 albums: [artist, title, year, genre]. Reviewing any one completes a normal node
     x, y  map position. Leave both out on a new node and the app places it beside its parent

   Rules: at most 4 albums per node, at most 6 connections per node (counting both directions), an
   album in one node only, and christian nodes connect to exactly one other node.

   A node is open when it's an entry, or when a node it connects to has a reviewed album. A core
   opens its other connections in order as you review it (1 of 4 opens the first quarter, all 4
   opens everything), so the order nodes appear in this file matters: friendliest branches first.

   TREE_WAITING — albums from the lists that don't have a node yet. */
const TREE_REGIONS = [
  {id: "folk", name: "Folk & Songwriters", hue: 28},
  {id: "country", name: "Country & Americana", hue: 42},
  {id: "indie", name: "Indie & Alternative", hue: 265},
  {id: "emo", name: "Emo & Punk", hue: 348},
  {id: "rock", name: "Rock", hue: 14},
  {id: "metal", name: "Metal", hue: 0},
  {id: "pop", name: "Pop", hue: 325},
  {id: "soul", name: "R&B, Soul & Funk", hue: 300},
  {id: "hiphop", name: "Hip-Hop", hue: 22},
  {id: "jazz", name: "Jazz & Blues", hue: 205},
  {id: "electronic", name: "Electronic", hue: 190},
  {id: "latin", name: "Latin America", hue: 350},
  {id: "caribbean", name: "Caribbean", hue: 130},
  {id: "africa", name: "Africa", hue: 35},
  {id: "mena", name: "Middle East & North Africa", hue: 50},
  {id: "southasia", name: "South Asia", hue: 310},
  {id: "eastasia", name: "East & Southeast Asia", hue: 335},
  {id: "europe", name: "Europe", hue: 230},
  {id: "score", name: "Scores & Soundtracks", hue: 90},
  {id: "classical", name: "Classical", hue: 165}
];
const TREE_NODES = [
  {id:"fo-in", r:"folk", n:"Indie folk", k:"entry", x:484, y:2423, to:[], al:[
    ["Phoebe Bridgers","Punisher","","indie rock / indie folk"],
    ["The Lumineers","The Lumineers","2012","Folk Rock / Americana"],
    ["Vance Joy","Dream Your Life Away","2014","Indie Folk / Pop"],
    ["Blind Pilot","3 Rounds and a Sound","2008","Indie Folk"]]},
  {id:"fo-indiecore", r:"folk", n:"Indie folk core", k:"core", x:588, y:2307, to:["fo-in"], al:[
    ["Sufjan Stevens","Illinois","2005","Chamber Pop"],
    ["Bon Iver","For Emma, Forever Ago","2007","Indie Folk"],
    ["Phoebe Bridgers","Stranger in the Alps","2017","Indie Folk / Singer-Songwriter"],
    ["Adrianne Lenker","songs","2020","Indie Folk"]]},
  {id:"fo-core", r:"folk", n:"Folk core", k:"core", x:471, y:2574, to:["fo-in"], al:[
    ["Bob Dylan","The Freewheelin' Bob Dylan","1963","Contemporary Folk"],
    ["Nick Drake","Pink Moon","1972","Folk"],
    ["Joni Mitchell","Blue","1971","Folk"],
    ["Simon & Garfunkel","Bridge over Troubled Water","1970","Folk Rock"]]},
  {id:"fo-newfolk", r:"folk", n:"New indie folk", x:729, y:2384, to:["fo-indiecore"], al:[
    ["Haley Heynderickx","I Need to Start a Garden","2018","Indie Folk"],
    ["Anna Tivel","The Question","2017","Indie Folk / Singer-Songwriter"],
    ["boygenius","The Record","2023","Indie Rock / Folk Rock"],
    ["Lucy Dacus","Forever Is a Feeling","2025","Indie Folk / Singer-Songwriter"]]},
  {id:"fo-songw", r:"folk", n:"Quiet songwriters", x:715, y:2223, to:["fo-indiecore"], al:[
    ["Elliott Smith","Either/Or","1997","Indie Folk"],
    ["José González","Veneer","2003","Indie Folk"],
    ["Damien Rice","O","2002","Singer-Songwriter / Folk"],
    ["Keaton Henson","Birthdays","2013","Indie Folk / Singer-Songwriter"]]},
  {id:"fo-oddfolk", r:"folk", n:"Strange folk", x:498, y:2176, to:["fo-indiecore"], al:[
    ["Neutral Milk Hotel","In the Aeroplane Over the Sea","1998","Indie Folk"],
    ["The Microphones","\"The Glow\" Pt. 2","2001","Indie Folk"],
    ["Cameron Winter","Heavy Metal","","singer-songwriter / chamber folk"],
    ["The Mountain Goats","The Sunset Tree (2025 Remaster)","","Indie folk / Folk rock"]]},
  {id:"fo-lofi", r:"folk", n:"Home-recorded folk", x:821, y:2508, to:["fo-newfolk"], al:[
    ["Field Medic","Songs from the Sunroom","2017","Indie Folk / Lo-Fi"],
    ["Lomelda","Hannah","2015","Indie Folk / Lo-Fi"],
    ["Frog","Frog for Sale","","folk / indie"],
    ["Joanna Sternberg","I've Got Me","2023","Indie Folk / Singer-Songwriter"]]},
  {id:"fo-sadfolk", r:"folk", n:"Grief and hush", x:860, y:2178, to:["fo-songw"], al:[
    ["Sufjan Stevens","Carrie & Lowell","2015","Indie Folk"],
    ["Mount Eerie","A Crow Looked at Me","2017","Experimental Folk / Singer-Songwriter"],
    ["Damien Jurado","The Horizon Just Laughed","2018","Indie Folk / Americana"],
    ["Mark Kozelek","Live at Phoenix Public House Melbourne","2014","Singer-Songwriter / Folk"]]},
  {id:"fo-brit", r:"folk", n:"British strummers", x:686, y:2082, to:["fo-songw"], al:[
    ["Ben Howard","Every Kingdom","2011","Folk Rock"],
    ["Ben Howard","I Forget Where We Were","2014","Indie Folk / Alternative Rock"],
    ["Lucy Rose","Like I Used To","2012","Indie Folk / Singer-Songwriter"],
    ["Ed Sheeran","+","2011","Pop / Folk Pop"]]},
  {id:"fo-wander", r:"folk", n:"Wandering folk pop", x:773, y:1965, to:["fo-brit"], al:[
    ["Hollow Coves","Wanderlust","2017","Indie Folk"],
    ["Birdy","Fire Within","2013","Indie Pop / Singer-Songwriter"],
    ["Wild Child","The Runaround","","Indie folk / Folk rock"],
    ["Annabelle Dinda","Some Things Never Leave","","Indie folk / Folk rock"]]},
  {id:"fo-omaha", r:"folk", n:"Confessional folk", x:467, y:2030, to:["fo-oddfolk"], al:[
    ["Bright Eyes","I'm Wide Awake, It's Morning","2005","Indie Folk / Americana"],
    ["Bright Eyes","Fevers and Mirrors","","folk / Indie rock"],
    ["Better Oblivion Community Center","Better Oblivion Community Center","2019","Indie Rock / Folk Rock"],
    ["Conor Oberst","Upside Down Mountain","2014","Americana / Folk Rock"]]},
  {id:"fo-folktronica", r:"folk", n:"Folktronica", x:862, y:2652, to:["fo-lofi"], al:[
    ["Quiet Light","Fourth of July","2023","Alternative / Ambient Pop"],
    ["Quiet Light","Going Nowhere","","Alt pop / Folktronica"],
    ["Four Tet","Rounds","2003","Folktronica"],
    ["Lockimara","Only Sun, Only Moon","","Folktronica / Folk rock"]]},
  {id:"fo-rockcore", r:"folk", n:"Folk rock core", k:"core", x:311, y:2534, to:["fo-core"], al:[
    ["Bob Dylan","Bringing It All Back Home","1965","Folk Rock"],
    ["Bob Dylan","Highway 61 Revisited","1965","Folk Rock"],
    ["Bob Dylan","Blonde on Blonde","1966","Folk Rock"],
    ["The Byrds","Mr. Tambourine Man","1965","Folk Rock"]]},
  {id:"fo-laurel", r:"folk", n:"Soft seventies songwriters", x:533, y:2728, to:["fo-core"], al:[
    ["Carole King","Tapestry","1971","Singer-Songwriter"],
    ["James Taylor","Sweet Baby James","1970","Folk"],
    ["Cat Stevens","Tea for the Tillerman","1970","Folk"],
    ["John Denver","Poems, Prayers and Promises","","country / Singer songwriter"]]},
  {id:"fo-joni", r:"folk", n:"Folk drifting into jazz", x:617, y:2614, to:["fo-core"], al:[
    ["Joni Mitchell","Clouds","1969","Folk"],
    ["Joni Mitchell","Court and Spark","1974","Folk"],
    ["Joni Mitchell","Hejira","1976","Folk"],
    ["Joni Mitchell","The Hissing of Summer Lawns","1975","Singer-Songwriter"]]},
  {id:"fo-dylan", r:"folk", n:"Dylan, older", x:249, y:2389, to:["fo-rockcore"], al:[
    ["Bob Dylan","Blood on the Tracks","1975","Folk Rock"],
    ["Bob Dylan","John Wesley Harding","1967","Folk Rock"],
    ["Bob Dylan","Time Out of Mind","","singer-songwriter / folk rock"],
    ["Bob Dylan","\"Love And Theft\"","2001","Singer-Songwriter"]]},
  {id:"fo-dylan2", r:"folk", n:"Dylan off the path", x:216, y:2245, to:["fo-dylan"], al:[
    ["Bob Dylan & The Band","The Basement Tapes","1975","Folk Rock"],
    ["Bob Dylan","Street-Legal","1978","Rock/Folk Rock"],
    ["Bob Dylan","Dylan (1973)","","Folk rock"]]},
  {id:"fo-csn", r:"folk", n:"Harmony folk rock", x:159, y:2511, to:["fo-rockcore"], al:[
    ["Crosby, Stills & Nash","Crosby, Stills & Nash","1969","Folk Rock"],
    ["Crosby, Stills, Nash & Young","Déjà Vu","1970","Folk Rock"],
    ["Neil Young","Harvest","1972","Folk Rock"],
    ["Neil Young","After the Gold Rush","1970","Folk Rock"]]},
  {id:"fo-neil", r:"folk", n:"Ragged folk rock", x:11, y:2488, to:["fo-csn"], al:[
    ["Neil Young & Crazy Horse","Everybody Knows This Is Nowhere","1969","Country Rock"],
    ["Neil Young","On the Beach","1974","Singer-Songwriter"],
    ["Neil Young","Tonight's the Night","1975","Country Rock"],
    ["Neil Young & Crazy Horse","Rust Never Sleeps","1979","Folk Rock"]]},
  {id:"fo-brfolk", r:"folk", n:"British and Irish folk", x:206, y:2649, to:["fo-rockcore"], al:[
    ["Nick Drake","Bryter Layter","","folk / singer-songwriter"],
    ["Van Morrison","Astral Weeks","1968","Folk Rock"],
    ["Van Morrison","Moondance","1970","Folk Rock"],
    ["Richard & Linda Thompson","I Want to See the Bright Lights Tonight","1974","British Folk Rock"]]},
  {id:"fo-poets", r:"folk", n:"Storytellers", x:430, y:2839, to:["fo-laurel"], al:[
    ["John Prine","John Prine","1971","Folk"],
    ["Leonard Cohen","Songs of Leonard Cohen","1967","Folk"],
    ["Randy Newman","Sail Away","1972","Piano Rock"],
    ["Tom Waits","Rain Dogs","1985","Experimental Rock"]]},
  {id:"fo-simon", r:"folk", n:"Folk goes global", x:593, y:2869, to:["fo-laurel"], al:[
    ["Paul Simon","Graceland","1986","Pop Rock"],
    ["Paul Simon","Paul Simon","1972","Singer-Songwriter"]]},
  {id:"fo-women", r:"folk", n:"Singular voices", x:300, y:2907, to:["fo-poets"], al:[
    ["Tracy Chapman","Tracy Chapman","1988","Singer-Songwriter"],
    ["Laura Nyro","Eli and the Thirteenth Confession","1968","Pop Soul"],
    ["Sinéad O'Connor","I Do Not Want What I Haven't Got","1990","Singer-Songwriter"],
    ["PJ Harvey","Stories from the City, Stories from the Sea","2000","Singer-Songwriter"]]},
  {id:"fo-chr1", r:"folk", n:"Christian indie folk", k:"christian", x:440, y:2301, to:["fo-indiecore"], al:[
    ["Josh Garrels","Love & War & the Sea In Between","2011","Indie Folk / Christian"],
    ["Rich Mullins","A Liturgy, a Legacy, and a Ragamuffin Band","1993","Contemporary Christian / Folk Rock"],
    ["Jon Foreman","The Wonderlands: Darkness","2015","Singer-Songwriter / Folk"],
    ["Chris Renzema","Age to Age","2014","Christian/Indie Folk"]]},
  {id:"fo-chr2", r:"folk", n:"Jesus Music", k:"christian", x:686, y:2756, to:["fo-laurel"], al:[
    ["Keith Green","No Compromise","1978","Contemporary Christian / Jesus Music"],
    ["2nd Chapter of Acts","With Footnotes","1974","Contemporary Christian / Jesus Music"],
    ["Derek Webb","She Must and Shall Go Free","2003","Christian Folk / Indie Rock"]]},
  {id:"fo-chr3", r:"folk", n:"Christian folk rock", k:"christian", x:346, y:2675, to:["fo-rockcore"], al:[
    ["Rich Mullins","Winds Of Heaven, Stuff Of Earth","","Christian"],
    ["Caedmon’s Call","In the Company of Angels: A Call to Worship","2001","Contemporary Christian / Folk"],
    ["Phil Keaggy","The Master and the Musician","1978","Contemporary Christian / Instrumental"],
    ["Josiah Queen","The Prodigal (Deluxe Edition)","2024","Christian Contemporary"]]},
  {id:"fo-chr4", r:"folk", n:"Dylan's gospel record", k:"christian", x:107, y:2330, to:["fo-dylan"], al:[
    ["Bob Dylan","Slow Train Coming","1979","Christian Rock / Gospel"]]},
  {id:"fo-fleet", r:"folk", n:"Harmony indie folk", x:642, y:1894, to:["fo-wander"], al:[
    ["Fleet Foxes","Fleet Foxes","2008","Indie Folk"],
    ["Iron & Wine","Our Endless Numbered Days","2004","Indie Folk"],
    ["Gregory Alan Isakov","This Empty Northern Hemisphere","2009","Indie Folk"],
    ["The Head and the Heart","The Head and the Heart","2011","Indie Folk"]]},
  {id:"fo-dusk", r:"folk", n:"Hushed confessions", x:875, y:2346, to:["fo-newfolk"], al:[
    ["Julien Baker","Sprained Ankle","2015","Indie Folk"],
    ["Angel Olsen","Burn Your Fire for No Witness","2014","Indie Folk"],
    ["Tomberlin","At Weddings","2018","Indie Folk"],
    ["Hand Habits","placeholder","2019","Indie Folk"]]},
  {id:"fo-story", r:"folk", n:"Literary indie", x:363, y:1925, to:["fo-omaha","em-soft"], al:[
    ["The Weakerthans","Left and Leaving","2000","Indie Rock"],
    ["The Decemberists","Picaresque","2005","Indie Folk"],
    ["Okkervil River","Black Sheep Boy","2005","Indie Folk"],
    ["John K. Samson","Winter Wheat","2016","Indie Folk"]]},
  {id:"fo-lofi2", r:"folk", n:"Four-track folk", x:971, y:2503, to:["fo-lofi"], al:[
    ["Elliott Smith","Roman Candle","1994","Indie Folk"],
    ["Mount Eerie","Lost Wisdom","2008","Indie Folk"],
    ["Advance Base","A Shut-In's Prayer","2012","Lo-Fi"],
    ["Daniel Johnston","Yip/Jump Music","1983","Lo-Fi"]]},
  {id:"fo-freak", r:"folk", n:"Freak folk", x:349, y:2141, to:["fo-oddfolk"], al:[
    ["Vashti Bunyan","Just Another Diamond Day","1970","Folk"],
    ["Devendra Banhart","Rejoicing in the Hands","2004","Freak Folk"],
    ["Joanna Newsom","The Milk-Eyed Mender","2004","Freak Folk"],
    ["Animal Collective","Sung Tongs","2004","Freak Folk"]]},
  {id:"fo-freak2", r:"folk", n:"Freak folk, further out", x:212, y:2078, to:["fo-freak"], al:[
    ["Joanna Newsom","Ys","2006","Freak Folk"],
    ["Linda Perhacs","Parallelograms","1970","Psychedelic Folk"],
    ["The Incredible String Band","The Hangman's Beautiful Daughter","1968","Psychedelic Folk"],
    ["Comus","First Utterance","1971","Psychedelic Folk"]]},
  {id:"fo-trad", r:"folk", n:"Old songs, new voices", x:97, y:2749, to:["fo-brfolk"], al:[
    ["Karen Dalton","In My Own Time","1971","Folk"],
    ["Fairport Convention","Liege & Lief","1969","Folk Rock"],
    ["Pentangle","Basket of Light","1969","Folk"],
    ["Lankum","False Lankum","2023","Folk"]]},
  {id:"fo-finger", r:"folk", n:"Fingerstyle guitar", x:594, y:2488, to:["fo-core"], al:[
    ["Leo Kottke","6- and 12-String Guitar","1969","Folk"],
    ["William Tyler","Modern Country","2016","Folk"],
    ["John Fahey","The Transfiguration of Blind Joe Death","1965","Folk"],
    ["Gwenifer Raymond","You Never Were Much of a Dancer","2018","Folk"]]},
  {id:"co-in", r:"country", n:"Country for indie kids", k:"entry", x:419, y:1446, to:["fo-in"], al:[
    ["MJ Lenderman","Manning Fireworks","","Alt-country / slacker rock"],
    ["MJ Lenderman","Boat Songs","2022","Indie Rock / Alt-Country"],
    ["Kacey Musgraves","Golden Hour","2018","Country Pop"],
    ["Wilco","Yankee Hotel Foxtrot","2002","Alternative Rock"]]},
  {id:"co-americana", r:"country", n:"Americana core", k:"core", x:521, y:1327, to:["co-in"], al:[
    ["Lucinda Williams","Car Wheels on a Gravel Road","1998","Americana"],
    ["The Band","The Band","1969","Rock"],
    ["Gillian Welch","Time (The Revelator)","2001","Americana"],
    ["Jason Isbell","Southeastern","2013","Singer-Songwriter"]]},
  {id:"co-core", r:"country", n:"Country core", k:"core", x:270, y:1406, to:["co-in"], al:[
    ["Johnny Cash","At Folsom Prison","1968","Country"],
    ["Hank Williams","40 Greatest Hits","1978","Country"],
    ["Willie Nelson","Red Headed Stranger","1975","Country"],
    ["Dolly Parton","Coat of Many Colors","1971","Country"]]},
  {id:"co-alt", r:"country", n:"Twang and distortion", x:430, y:1600, to:["co-in","in-now"], al:[
    ["Wednesday","Bleeds","2025","Indie Rock / Country Rock"],
    ["Pinegrove","Everything So Far","2015","Indie Rock / Emo"],
    ["Alex G","Rocket","","indie folk / Alt-country"],
    ["Band of Horses","Cease to Begin","2007","Indie Rock / Americana"]]},
  {id:"co-cosmic", r:"country", n:"Cosmic country", x:641, y:1414, to:["co-americana"], al:[
    ["The Flying Burrito Brothers","The Gilded Palace of Sin","1969","Country Rock"],
    ["The Byrds","Sweetheart of the Rodeo","1968","Country Rock"],
    ["Grateful Dead","American Beauty","1970","Folk Rock"],
    ["Grateful Dead","Workingman's Dead","1970","Folk Rock"]]},
  {id:"co-band", r:"country", n:"Roots rock", x:591, y:1192, to:["co-americana","fo-rockcore"], al:[
    ["The Band","Music from Big Pink","1968","Rock"],
    ["Lucinda Williams","Lucinda Williams","1988","Americana"],
    ["Linda Ronstadt","Heart Like a Wheel","1974","Country Rock"],
    ["Bonnie Raitt","Nick of Time","1989","Blues Rock"]]},
  {id:"co-classic", r:"country", n:"Honky-tonk and Nashville", x:290, y:1248, to:["co-core"], al:[
    ["Dolly Parton","Jolene","1974","Country"],
    ["Patsy Cline","The Ultimate Collection","1988","Country"],
    ["Loretta Lynn","Coal Miner's Daughter","1970","Americana"],
    ["Merle Haggard","Down Every Road 1962-1994","1996","Country"]]},
  {id:"co-outlaw", r:"country", n:"Outlaws and ballads", x:120, y:1434, to:["co-core"], al:[
    ["Johnny Cash","American IV: The Man Comes Around","2002","Country / Americana"],
    ["Marty Robbins","Gunfighter Ballads and Trail Songs","1959","Country / Western"],
    ["Waylon Jennings & Willie Nelson","Waylon & Willie","1978","Outlaw Country"],
    ["Glen Campbell","By The Time I Get To Phoenix","","country / Vinyl"]]},
  {id:"co-bluegrass", r:"country", n:"Bluegrass", x:374, y:1120, to:["co-classic"], al:[
    ["Bill Monroe","Bill Monroe's Country Music Hall Of Fame","","Bluegrass / Vinyl"],
    ["Flatt & Scruggs","Foggy Mountain Jamboree","1957","Bluegrass"],
    ["Alison Krauss & Union Station","New Favorite","2001","Bluegrass"],
    ["Old & In the Way","Old & In the Way","1975","Bluegrass"]]},
  {id:"co-pop", r:"country", n:"Country pop", x:181, y:1144, to:["co-classic","po-taylor"], al:[
    ["Taylor Swift","Taylor Swift","2006","Country Pop"],
    ["Taylor Swift","Fearless (Taylor's Version)","2021","Country Pop / Pop"],
    ["Dixie Chicks","Fly","1999","Country"],
    ["Shania Twain","Come on Over","1997","Country Pop"]]},
  {id:"co-modern", r:"country", n:"Modern country", x:41, y:1192, to:["co-pop"], al:[
    ["Miranda Lambert","The Weight of These Wings","2016","Contemporary Country"],
    ["Eric Church","Chief","2011","Contemporary Country"],
    ["Morgan Wallen","Dangerous: The Double Album","2021","Country"],
    ["Morgan Wallen","One Thing At A Time","2023","Country"]]},
  {id:"co-soul", r:"country", n:"Country soul", x:16, y:1540, to:["co-outlaw","rb-sam"], al:[
    ["Ray Charles","Modern Sounds in Country and Western Music","1962","R&B"],
    ["Elvis Presley","From Elvis in Memphis","1969","Blue-Eyed Soul"]]},
  {id:"co-nat", r:"country", n:"Indigenous rock and folk", x:640, y:1565, to:["co-cosmic","fo-poets"], al:[
    ["Redbone","Wovoka","1973","Indigenous NA Contemporary"],
    ["Buffy Sainte-Marie","Illuminations","1969","Indigenous NA Contemporary"]]},
  {id:"co-nat2", r:"country", n:"Indigenous, past and future", x:785, y:1542, to:["co-nat"], al:[
    ["R. Carlos Nakai","Canyon Trilogy","1989","Indigenous NA Contemporary"],
    ["The Halluci Nation","Nation II Nation","2013","Indigenous NA Contemporary"],
    ["Tanya Tagaq","Animism","2014","Indigenous NA Contemporary"]]},
  {id:"co-chr", r:"country", n:"Country hymns", k:"christian", x:246, y:1559, to:["co-core"], al:[
    ["Johnny Cash","My Mother's Hymn Book","2004","Gospel / Americana"],
    ["Johnny Cash","Hymns by Johnny Cash","1959","Gospel / Country"]]},
  {id:"in-in", r:"indie", n:"Indie rock", k:"entry", x:1709, y:2968, to:["fo-in"], al:[
    ["Mitski","Be the Cowboy","","indie rock / americana"],
    ["Soccer Mommy","Clean","","indie rock / indie pop"],
    ["Lucy Dacus","Home Video","2021","Indie Rock / Singer-Songwriter"],
    ["Snail Mail","Lush","","indie / indie rock"]]},
  {id:"in-pop", r:"indie", n:"Indie pop", k:"entry", x:1578, y:3068, to:["in-in"], al:[
    ["Japanese Breakfast","Jubilee","2021","Indie Pop / Art Pop"],
    ["beabadoobee","Beatopia","2022","Indie Rock / Dream Pop"],
    ["The Postal Service","Give Up","2003","Indietronica / Synthpop"],
    ["Frankie Cosmos","Next Thing","2016","Indie Pop"]]},
  {id:"in-core", r:"indie", n:"Indie rock core", k:"core", x:1854, y:2890, to:["in-in"], al:[
    ["Pixies","Doolittle","1989","Alternative Rock"],
    ["Pavement","Crooked Rain, Crooked Rain","1994","Slacker Rock"],
    ["Arcade Fire","Funeral","2004","Indie Rock"],
    ["Mitski","Puberty 2","2016","Indie Rock"]]},
  {id:"in-now", r:"indie", n:"Indie rock now", x:1589, y:2888, to:["in-in"], al:[
    ["Soccer Mommy","Color Theory","2020","Indie Rock / Dream Pop"],
    ["Julia Jacklin","Crushing","2019","Indie Rock / Singer-Songwriter"],
    ["Indigo De Souza","Any Shape You Take","2021","Indie Rock"],
    ["Samia","Bloodless","2025","Indie Rock / Singer-Songwriter"]]},
  {id:"in-soft", r:"indie", n:"Soft-focus indie", x:1538, y:2760, to:["in-now","fo-newfolk"], al:[
    ["Big Thief","Masterpiece","2016","Indie Rock / Folk Rock"],
    ["Faye Webster","Atlanta Millionaires Club","2019","Indie Folk / R&B"],
    ["Alice Phoebe Lou","Shelter","","Indie folk / Soft rock"],
    ["Way Dynamic","Massive Shoe","","soft rock / acoustic"]]},
  {id:"in-raw", r:"indie", n:"Raw-nerve indie", x:1440, y:2842, to:["in-now"], al:[
    ["Mitski","Bury Me at Makeout Creek","2013","Indie Rock"],
    ["Snail Mail","Valentine","2021","Indie Rock"],
    ["Blondshell","Violins","","Indie rock / Alt rock"],
    ["Slow Pulp","Melodie","","Indie rock"]]},
  {id:"in-big", r:"indie", n:"Big-hearted indie", x:1479, y:2976, to:["in-now"], al:[
    ["Samia","The Baby","2020","Indie Rock / Singer-Songwriter"],
    ["Samia","Honey","","singer-songwriter / pop"],
    ["Leith Ross","To Learn","2023","Indie Folk / Singer-Songwriter"],
    ["Mitski","Nothing's About to Happen to Me","","americana / indie rock"]]},
  {id:"in-popcore", r:"indie", n:"Indie pop core", k:"core", x:1418, y:3121, to:["in-pop"], al:[
    ["Alvvays","Antisocialites","2017","Indie Pop / Dream Pop"],
    ["Vampire Weekend","Modern Vampires of the City","2013","Indie Pop"],
    ["Belle and Sebastian","If You're Feeling Sinister","1996","Chamber Pop"],
    ["The Magnetic Fields","69 Love Songs","1999","Indie Pop"]]},
  {id:"in-twee", r:"indie", n:"Twee", x:1323, y:2996, to:["in-popcore"], al:[
    ["Sidney Gish","No Dogs Allowed","2017","Indie Pop / Lo-Fi"],
    ["Free Cake for Every Creature","Talking Quietly of Anything With You","2016","Indie Folk / Lo-Fi Pop"],
    ["Frankie Cosmos","Inner World Peace","2022","Indie Pop"],
    ["Mirah","You Think It's Like This But Really It's Like This","2000","Indie Folk / Experimental Pop"]]},
  {id:"in-bedroom", r:"indie", n:"Bedroom pop", x:1269, y:2857, to:["in-twee"], al:[
    ["Alex G","RACE","2010","Lo-Fi Indie Rock"],
    ["Derby","Slugger","2025","Indie Rock"],
    ["Alex G","RULES","","bedroom pop / indie"],
    ["SoKo","I Thought I Was an Alien","2012","Indie Folk / Indie Pop"]]},
  {id:"in-alexg", r:"indie", n:"Lo-fi oddballs", x:1206, y:2722, to:["in-bedroom","fo-lofi"], al:[
    ["Alex G","God Save the Animals","","indie rock / indie folk"],
    ["Alex G","TRICK","","indie rock / Lo-Fi"],
    ["Alex G","DSU","","slacker rock / indie"],
    ["Alex G","House of Sugar","","psychedelic / americana"]]},
  {id:"in-alexg2", r:"indie", n:"Deeper lo-fi", x:1110, y:2837, to:["in-alexg"], al:[
    ["Alex G","Headlights","2025","Indie Rock / Lo-Fi"],
    ["Alex G","Beach Music","","slowcore / indie rock"],
    ["Alex G","Nothing","","indie / folk"],
    ["Alex G","WINNER","","indie / Slacker rock"]]},
  {id:"in-jangle", r:"indie", n:"Jangle pop", x:1260, y:3120, to:["in-popcore"], al:[
    ["The Smiths","The Queen Is Dead","1986","Alternative Rock"],
    ["The Sundays","Reading, Writing and Arithmetic","","jangle pop / indie pop"],
    ["R.E.M.","Murmur","1983","Alternative Rock"],
    ["Mac DeMarco","Another One","2015","Indie Rock / Lo-Fi Pop"]]},
  {id:"in-chamber", r:"indie", n:"Chamber pop", x:1320, y:3240, to:["in-popcore","la-bossa"], al:[
    ["Weyes Blood","Titanic Rising","2019","Art Pop / Psychedelic Pop"],
    ["Clairo","Sling","2021","Indie Pop / Folk"],
    ["Japanese Breakfast","For Melancholy Brunettes (& Sad Women)","2025","Indie Pop / Chamber Pop"],
    ["Mei Semones","Animaru","2025","Jazz Pop / Bossa Nova"]]},
  {id:"in-dreamcore", r:"indie", n:"Dream pop and shoegaze core", k:"core", x:1487, y:3259, to:["in-popcore"], al:[
    ["Cocteau Twins","Heaven or Las Vegas","1990","Dream Pop"],
    ["My Bloody Valentine","Loveless","1991","Shoegaze"],
    ["Slowdive","Souvlaki","1993","Dream Pop"],
    ["Beach House","Teen Dream","2010","Dream Pop"]]},
  {id:"in-gaze", r:"indie", n:"New shoegaze", x:1417, y:3392, to:["in-dreamcore"], al:[
    ["Feeble Little Horse","Girl with Fish","2023","Noise Rock / Indie Rock"],
    ["Wednesday","I Was Trying to Describe You to Someone","2020","Indie Rock / Shoegaze"],
    ["Winter","Adult Romantix","2025","Dream Pop / Shoegaze"],
    ["feeble little horse","Hayday","","Indie rock / Noise pop"]]},
  {id:"in-dream2", r:"indie", n:"Slow dream pop", x:1595, y:3358, to:["in-dreamcore"], al:[
    ["Cigarettes After Sex","Cry","2019","Dream Pop / Slowcore"],
    ["Men I Trust","Oncle Jazz","2019","Dream Pop / Indie Pop"],
    ["Fine","Jazz dreams","","Neo psychedelia / Hypnagogic Pop"],
    ["Chanel Beads","Your Day Will Come","","trip hop / Neo-Psychedelia"]]},
  {id:"in-slow", r:"indie", n:"Slowcore", x:1681, y:3475, to:["in-dream2","fo-sadfolk"], al:[
    ["Low","Things We Lost in the Fire","2001","Slowcore"],
    ["Duster","Stratosphere","1998","Slowcore"],
    ["Codeine","Frigid Stars","1990","Slowcore"]]},
  {id:"in-indtron", r:"indie", n:"Indietronica", x:1705, y:3134, to:["in-pop","fo-folktronica"], al:[
    ["QUICKLY, QUICKLY","I Heard That Noise","2025","Neo-Soul / Alternative R&B"],
    ["After","Fell Asleep in the Sun","","Indietronica / Trip hop"],
    ["Quiet Light","Blue Angel Sparkling Silver 2","","Folktronica / Indietronica"],
    ["Ecco2K","Echo","","indie / indietronica"]]},
  {id:"in-indt2", r:"indie", n:"Indietronica, odd corners", x:1738, y:3275, to:["in-indtron"], al:[
    ["Toro y Moi","Unerthed: Hole Erth Unplugged","","Americana / Pop rap"],
    ["Ethan Gruska","En Garde","2023","Art Pop / Singer-Songwriter"],
    ["Quadeca","life 1","","Indietronica"],
    ["Lala Lala","Heaven 2","","Alt pop / Indietronica"]]},
  {id:"in-00", r:"indie", n:"2000s indie", x:1876, y:3045, to:["in-core"], al:[
    ["Modest Mouse","Good News for People Who Love Bad News","2004","Indie Rock"],
    ["Death Cab for Cutie","Transatlanticism","2003","Indie Rock / Emo"],
    ["Cage the Elephant","Melophobia","2013","Alternative Rock"],
    ["The Beths","Expert in a Dying Field","2022","Indie Rock / Power Pop"]]},
  {id:"in-pix", r:"indie", n:"Quiet-loud", x:1981, y:2973, to:["in-core"], al:[
    ["Pixies","Surfer Rosa","1988","Indie Rock"],
    ["The Breeders","Last Splash","1993","Alternative Rock"],
    ["Liz Phair","Exile in Guyville","1993","Alternative Rock"],
    ["Weezer","Weezer (Blue Album)","1994","Power Pop"]]},
  {id:"in-slack", r:"indie", n:"Slacker rock", x:2023, y:2854, to:["in-core"], al:[
    ["Pavement","Slanted and Enchanted","1992","Indie Rock"],
    ["Yo La Tengo","I Can Hear the Heart Beating as One","1997","Indie Rock"],
    ["Beck","Odelay","1996","Alternative Rock"],
    ["Pavement","Wowee Zowee","1995","Indie Rock"]]},
  {id:"in-loud", r:"indie", n:"College rock", x:1925, y:2775, to:["in-core"], al:[
    ["The Replacements","Let It Be","1984","Alternative Rock"],
    ["Sonic Youth","Daydream Nation","1988","Noise Rock"],
    ["Sonic Youth","Goo","1990","Noise Rock"],
    ["Hüsker Dü","New Day Rising","1985","Post-Hardcore"]]},
  {id:"in-garage", r:"indie", n:"Garage rock revival", x:1895, y:3191, to:["in-00"], al:[
    ["The Strokes","Is This It","2001","Garage Rock Revival"],
    ["Yeah Yeah Yeahs","Fever to Tell","2003","Garage Rock Revival"],
    ["Arctic Monkeys","AM","2013","Pop Rock"],
    ["The White Stripes","Elephant","2003","Garage Rock Revival"]]},
  {id:"in-brit", r:"indie", n:"Britpop", x:2013, y:3279, to:["in-garage"], al:[
    ["Oasis","(What's the Story) Morning Glory?","1995","Britpop"],
    ["Blur","Parklife","1994","Britpop"],
    ["Pulp","Different Class","1995","Britpop"],
    ["Oasis","Definitely Maybe","1994","Britpop"]]},
  {id:"in-madch", r:"indie", n:"Madchester", x:1916, y:3389, to:["in-brit","el-bigbeat"], al:[
    ["The Stone Roses","The Stone Roses","1989","Baggy"],
    ["Primal Scream","Screamadelica","1991","Alternative Dance"],
    ["Happy Mondays","Pills 'n' Thrills and Bellyaches","1990","Madchester"]]},
  {id:"in-postpunk", r:"indie", n:"Post-punk core", k:"core", x:1809, y:2722, to:["in-core"], al:[
    ["Joy Division","Unknown Pleasures","1979","Post-Punk"],
    ["Television","Marquee Moon","1977","Punk Rock"],
    ["Gang of Four","Entertainment!","1979","Post-Punk"],
    ["Wire","Pink Flag","1977","Punk Rock"]]},
  {id:"in-dark", r:"indie", n:"Goth and coldwave", x:1966, y:2656, to:["in-postpunk"], al:[
    ["The Cure","Disintegration","1989","Gothic Rock"],
    ["Molchat Doma","Этажи","2018","Post-Punk / Coldwave"],
    ["Joy Division","Closer","1980","Post-Punk"],
    ["Have a Nice Life","Deathconsciousness","2008","Post-Punk"]]},
  {id:"in-art", r:"indie", n:"Art punk", x:1868, y:2575, to:["in-postpunk"], al:[
    ["PJ Harvey","Rid of Me","1993","Alternative Rock"],
    ["The Slits","Cut","1979","Post-Punk"],
    ["The Raincoats","The Raincoats","1979","Art Punk"],
    ["X-Ray Spex","Germ Free Adolescents","1978","Punk Rock"]]},
  {id:"in-ppnew", r:"indie", n:"New guitar weirdos", x:1737, y:2597, to:["in-postpunk"], al:[
    ["Geese","3D Country","2023","Indie Rock / Art Rock"],
    ["Horsegirl","Phonetics On and On","2025","Post-Punk"],
    ["King Krule","6 Feet Beneath the Moon","2013","Alternative / Jazz Rock"],
    ["Geese","Getting Killed","2025","Post-Punk / Art Rock"]]},
  {id:"in-bcnr", r:"indie", n:"Windmill scene", x:1717, y:2455, to:["in-ppnew"], al:[
    ["Black Country, New Road","Ants From Up There","2022","Art Rock"],
    ["Black Country, New Road","For the first time","2021","Art Rock / Post-Rock"],
    ["Black Country, New Road","Forever Howlong","2025","Art Rock"],
    ["Jockstrap","I Love You Jennifer B","2022","Art Pop / Electronic"]]},
  {id:"in-postrock", r:"indie", n:"Post-rock core", k:"core", x:1590, y:2377, to:["in-bcnr"], al:[
    ["Slint","Spiderland","1991","Post-Rock"],
    ["Talk Talk","Laughing Stock","1991","Post-Rock"],
    ["Godspeed You Black Emperor!","Lift Yr. Skinny Fists Like Antennas to Heaven!","2000","Post-Rock"],
    ["Godspeed You Black Emperor!","F♯A♯∞","1997","Post-Rock"]]},
  {id:"in-exp", r:"indie", n:"Experimental rock", x:1725, y:2311, to:["in-postrock","ro-prog2"], al:[
    ["Swans","Soundtracks for the Blind","1996","Experimental Rock"],
    ["Anna von Hausswolff","ICONOCLASTS","2025","Experimental Rock / Neoclassical Darkwave"],
    ["Spiral Staircase","your inner world is deeply uninteresting","","alternative rock / post-rock"],
    ["Geordie Greep","The New Sound","","Progressive rock / jazz-rock"]]},
  {id:"in-newwave", r:"indie", n:"New wave core", k:"core", x:1640, y:2683, to:["in-postpunk"], al:[
    ["Talking Heads","Remain in Light","1980","New Wave"],
    ["Elvis Costello","This Year's Model","1978","New Wave"],
    ["Blondie","Parallel Lines","1978","New Wave"],
    ["The Cars","The Cars","1978","New Wave"]]},
  {id:"in-nw2", r:"indie", n:"Odd new wave", x:1559, y:2553, to:["in-newwave"], al:[
    ["The B-52's","The B-52's","1979","New Wave"],
    ["Devo","Q: Are We Not Men? A: We Are Devo!","1978","New Wave"],
    ["Talking Heads","More Songs About Buildings and Food","1978","New Wave"],
    ["Go-Go's","Beauty and the Beat","1981","New Wave"]]},
  {id:"in-nw3", r:"indie", n:"New wave radio", x:1476, y:2649, to:["in-newwave"], al:[
    ["Pretenders","Pretenders","1980","Rock"],
    ["The Police","Synchronicity","1983","Rock"],
    ["Elvis Costello","My Aim Is True","1977","New Wave"],
    ["David Bowie","Scary Monsters (And Super Creeps)","1980","New Wave"]]},
  {id:"in-chr", r:"indie", n:"Christian indie rock", k:"christian", x:2027, y:3091, to:["in-00"], al:[
    ["Switchfoot","Vice Verses","2011","Alternative Rock"],
    ["Sixpence None the Richer","Sixpence None the Richer","1997","Alternative Rock / Christian (borderline)"],
    ["Anberlin","Cities","2007","Alternative Rock / Christian (borderline)"],
    ["Switchfoot","Oh! Gravity.","2006","Alternative Rock S"]]},
  {id:"em-in", r:"emo", n:"Emo", k:"entry", x:1290, y:1830, to:["in-in"], al:[
    ["Hot Mulligan","You'll Be Fine","2020","Emo / Pop Punk"],
    ["The Front Bottoms","Talon of the Hawk","2013","Indie Rock/Folk Punk"],
    ["Joyce Manor","Never Hungover Again","2014","Pop Punk / Indie Rock"],
    ["Modern Baseball","You're Gonna Miss It All","2014","Emo / Indie Rock"]]},
  {id:"em-core", r:"emo", n:"Emo core", k:"core", x:1274, y:2008, to:["em-in"], al:[
    ["American Football","American Football","","math rock / midwest emo"],
    ["Title Fight","Floral Green","","post-hardcore / emo"],
    ["Sunny Day Real Estate","Diary","1994","Emo"],
    ["Jimmy Eat World","Bleed American","2001","Emo / Pop Punk"]]},
  {id:"em-poppunk", r:"emo", n:"Pop punk core", k:"core", x:1467, y:1761, to:["em-in"], al:[
    ["Jeff Rosenstock","We Cool?","2015","Punk Rock / Indie Rock"],
    ["Green Day","Dookie","1994","Pop Punk"],
    ["blink-182","Enema of the State","1999","Pop Punk"],
    ["Green Day","American Idiot","2004","Punk Rock"]]},
  {id:"em-folkpunk", r:"emo", n:"Folk punk", x:1167, y:1724, to:["em-in","fo-omaha"], al:[
    ["The Front Bottoms","The Front Bottoms","2011","Folk Punk / Indie Rock"],
    ["Defiance, Ohio","Share What Ya Got","","acoustic / Grunge"],
    ["Defiance, Ohio","Midwestern Minutes","","Folk punk"],
    ["AJJ","People Who Can Eat People Are the Luckiest People in the World","2007","Folk Punk"]]},
  {id:"em-mid", r:"emo", n:"Midwest emo", x:1105, y:1987, to:["em-core"], al:[
    ["Marietta","Summer Death","2015","Emo / Math Rock"],
    ["Free Throw","Those Days Are Gone","2014","Emo / Pop Punk"],
    ["Mom Jeans.","Best Buds","","emo / pop punk"],
    ["Tigers Jaw","Tigers Jaw","2009","Emo / Indie Rock"]]},
  {id:"em-mid2", r:"emo", n:"New Midwest emo", x:1075, y:1838, to:["em-mid"], al:[
    ["Origami Angel","Somewhere City","2019","Emo / Math Rock"],
    ["saturdays at your place","These Things Happen","","Midwest emo"],
    ["Hot Mulligan","The Sound a Body Makes When It’s Still","2025","Emo / Pop Punk"],
    ["Holidays in United States","How to Count to Five","","Midwest emo"]]},
  {id:"em-soft", r:"emo", n:"Emo grown up", x:967, y:1906, to:["em-mid","fo-lofi"], al:[
    ["Pinegrove","Skylight","","indie / rock"],
    ["Slaughter Beach, Dog","Birdie","2017","Indie Folk / Indie Rock"],
    ["Christian Lee Hutson","Beginners","","folk"]]},
  {id:"em-mcr", r:"emo", n:"Theatrical emo", x:1232, y:2157, to:["em-core","me-alt"], al:[
    ["My Chemical Romance","The Black Parade","2006","Rock Opera"],
    ["My Chemical Romance","I Brought You My Bullets, You Brought Me Your Love","2002","Emo / Post-Hardcore"],
    ["Static Dress","Injury Episode","","emocore / alternative metal"]]},
  {id:"em-pp2", r:"emo", n:"Pop punk, rowdier", x:1632, y:1822, to:["em-poppunk"], al:[
    ["Jeff Rosenstock","WORRY.","","pop punk / indie rock"],
    ["PUP","Morbid Stuff","2019","Punk Rock / Indie Rock"],
    ["Joyce Manor","I Used To Go To This Bar","","Pop punk / Power pop"],
    ["Simple Plan","No Pads, No Helmets...Just Balls (15th Anniversary Tour Edition)","","pop punk / rock"]]},
  {id:"em-ska", r:"emo", n:"Ska punk", x:1731, y:1944, to:["em-pp2","ca-dub"], al:[
    ["Rancid","...And Out Come the Wolves","","punk rock / ska punk"],
    ["Goldfinger","Hang-Ups","","ska punk / ska"],
    ["Bomb the Music Industry!","Adults!!!... Smart!!! Shithammered!!! And Excited By Nothing!!!!!!!","","indie rock / ska punk"]]},
  {id:"em-punk", r:"emo", n:"Punk core", k:"core", x:1560, y:1606, to:["em-poppunk"], al:[
    ["The Clash","London Calling","1979","Punk Rock"],
    ["Ramones","Ramones","1976","Punk Rock"],
    ["Sex Pistols","Never Mind the Bollocks, Here's the Sex Pistols","1977","Punk Rock"],
    ["The Clash","The Clash","1977","Punk Rock"]]},
  {id:"em-punk2", r:"emo", n:"Punk, faster and stranger", x:1705, y:1658, to:["em-punk"], al:[
    ["Buzzcocks","Singles Going Steady","1979","Punk Rock"],
    ["Ramones","Rocket to Russia","1977","Punk Rock"],
    ["X","Los Angeles","1980","Punk Rock"],
    ["The Clash","Sandinista!","1980","New Wave"]]},
  {id:"em-poet", r:"emo", n:"Art-minded punk", x:1697, y:1525, to:["em-punk","in-art"], al:[
    ["Patti Smith","Horses","1975","Punk Rock"],
    ["Sleater-Kinney","Dig Me Out","1997","Indie Rock"],
    ["The Modern Lovers","The Modern Lovers","1976","Garage Rock"],
    ["Minutemen","Double Nickels on the Dime","1984","Post-Punk"]]},
  {id:"em-proto", r:"emo", n:"Proto-punk", x:1576, y:1448, to:["em-punk"], al:[
    ["The Stooges","The Stooges","1969","Garage Rock"],
    ["The Stooges","Fun House","1970","Proto-Punk"],
    ["New York Dolls","New York Dolls","1973","Proto-Punk"],
    ["MC5","Kick Out the Jams","1969","Proto-Punk"]]},
  {id:"em-hc", r:"emo", n:"Hardcore core", k:"core", x:1439, y:1502, to:["em-punk"], al:[
    ["Turnstile","GLOW ON","2021","Hardcore Punk / Alternative Rock"],
    ["Black Flag","Damaged","1981","Hardcore Punk"],
    ["Bad Brains","Bad Brains","1982","Hardcore Punk"],
    ["Gorilla Biscuits","Start Today","1989","Hardcore Punk"]]},
  {id:"em-hc2", r:"emo", n:"New hardcore", x:1340, y:1384, to:["em-hc","me-core"], al:[
    ["Turnstile","NEVER ENOUGH","2025","Melodic Hardcore"],
    ["Drain","California Cursed","2020","Hardcore Punk / Crossover Thrash"],
    ["Piss","you made me / skin on linen","","Noise rock / Post hardcore"],
    ["Mandy, Indiana","URGH","","Deconstructed Club / industrial rock"]]},
  {id:"em-posthc", r:"emo", n:"Post-hardcore", x:1425, y:1643, to:["em-hc","in-loud"], al:[
    ["Fugazi","Repeater","1990","Post-Hardcore"],
    ["At the Drive-In","Relationship of Command","2000","Post-Hardcore"],
    ["Refused","The Shape of Punk to Come","1998","Post-Hardcore"]]},
  {id:"em-chr1", r:"emo", n:"Christian pop punk", k:"christian", x:1315, y:1707, to:["em-poppunk"], al:[
    ["Relient K","Two Lefts Don't Make a Right...But Three Do","2003","Christian Pop Punk"],
    ["Five Iron Frenzy","The End Is Here","2004","Christian Ska / Punk Rock"]]},
  {id:"em-chr2", r:"emo", n:"Christian metalcore", k:"christian", x:1293, y:1564, to:["em-posthc"], al:[
    ["Underoath","They're Only Chasing Safety","2004","Christian Metalcore"]]},
  {id:"em-90s", r:"emo", n:"Nineties emo", x:963, y:2047, to:["em-mid"], al:[
    ["The Promise Ring","Nothing Feels Good","1997","Emo"],
    ["Braid","Frame & Canvas","1998","Emo"],
    ["Mineral","The Power of Failing","1997","Emo"],
    ["Texas Is the Reason","Do You Know Who You Are?","1996","Emo"]]},
  {id:"em-twinkle", r:"emo", n:"Emo revival", x:1078, y:2139, to:["em-mid"], al:[
    ["Algernon Cadwallader","Some Kind of Cadwallader","2008","Midwest Emo"],
    ["Snowing","I Could Do Whatever I Wanted If I Wanted","2010","Midwest Emo"],
    ["Foxing","The Albatross","2013","Emo"],
    ["The World Is a Beautiful Place & I Am No Longer Afraid to Die","Whenever, If Ever","2013","Emo"]]},
  {id:"em-math", r:"emo", n:"Math rock", x:1364, y:2146, to:["em-core","in-postrock"], al:[
    ["TTNG","Animals","2008","Math Rock"],
    ["toe","the book about my idle plot on a vague anxiety","2005","Math Rock"],
    ["CHON","Grow","2015","Math Rock"],
    ["Don Caballero","What Burns Never Returns","1998","Math Rock"]]},
  {id:"em-math2", r:"emo", n:"Math rock, knottier", x:1479, y:2244, to:["em-math","ro-prog2"], al:[
    ["Battles","Mirrored","2007","Math Rock"],
    ["black midi","Schlagenheim","2019","Math Rock"],
    ["Hella","Hold Your Horse Is","2002","Math Rock"]]},
  {id:"em-wave", r:"emo", n:"Spoken and shouted", x:1440, y:2029, to:["em-core"], al:[
    ["La Dispute","Wildlife","2011","Post-Hardcore"],
    ["Touché Amoré","Stage Four","2016","Post-Hardcore"],
    ["Pianos Become the Teeth","Keep You","2014","Emo"]]},
  {id:"em-screamo", r:"emo", n:"Screamo", x:1501, y:1883, to:["em-wave","em-posthc"], al:[
    ["City of Caterpillar","City of Caterpillar","2002","Screamo"],
    ["Saetia","Saetia","1998","Screamo"],
    ["Orchid","Chaos Is Me","1999","Screamo"],
    ["pg.99","Document #8","2001","Screamo"]]},
  {id:"em-screamo2", r:"emo", n:"Modern screamo", x:1589, y:2007, to:["em-screamo"], al:[
    ["Loma Prieta","I.V.","2012","Screamo"],
    ["Birds in Row","We Already Lost the World","2018","Screamo"]]},
  {id:"em-gaze", r:"emo", n:"Emo meets shoegaze", x:1380, y:1918, to:["em-core","in-gaze"], al:[
    ["Citizen","Youth","2013","Emo"],
    ["Basement","Colourmeinkindness","2012","Emo"],
    ["Hum","You'd Prefer an Astronaut","1995","Alternative Rock / Shoegaze"],
    ["Nothing","Guilty of Everything","2014","Shoegaze"]]},
  {id:"em-gruff", r:"emo", n:"Gruff punk", x:1787, y:1812, to:["em-pp2"], al:[
    ["The Menzingers","After the Party","2017","Punk"],
    ["Jawbreaker","24 Hour Revenge Therapy","1994","Punk"],
    ["Against Me!","Reinventing Axl Rose","2002","Folk Punk"],
    ["The Lawrence Arms","Oh! Calcutta!","2006","Punk"]]},
  {id:"em-folkp2", r:"emo", n:"Folk punk, scrappier", x:1060, y:1615, to:["em-folkpunk"], al:[
    ["Days N' Daze","Rogue Taxidermy","2013","Folk Punk"],
    ["The Taxpayers","God, Forgive These Bastards","2012","Folk Punk"],
    ["Mischief Brew","Smash the Windows","2005","Folk Punk"]]},
  {id:"ro-in", r:"rock", n:"Classic rock", k:"entry", x:2426, y:1912, to:["fo-laurel"], al:[
    ["Billy Joel","The Stranger","1977","Pop Rock"],
    ["Fleetwood Mac","Rumours","1977","Rock"],
    ["The Beatles","Rubber Soul","1965","Rock"],
    ["Eagles","Hotel California","1976","Rock"]]},
  {id:"ro-core", r:"rock", n:"Classic rock core", k:"core", x:2603, y:1886, to:["ro-in"], al:[
    ["The Beatles","Abbey Road","1969","Rock"],
    ["Led Zeppelin","Led Zeppelin IV","1971","Hard Rock"],
    ["The Rolling Stones","Exile on Main St.","1972","Rock"],
    ["The Who","Who's Next","1971","Rock"]]},
  {id:"ro-alt", r:"rock", n:"Alternative rock core", k:"core", x:2336, y:2053, to:["ro-in"], al:[
    ["Radiohead","OK Computer","1997","Alternative Rock"],
    ["R.E.M.","Automatic for the People","1992","Alternative Rock"],
    ["U2","The Joshua Tree","1987","Rock"],
    ["Alanis Morissette","Jagged Little Pill","1995","Alternative Rock"]]},
  {id:"ro-beat", r:"rock", n:"Early Beatles", x:2272, y:1896, to:["ro-in"], al:[
    ["The Beatles","A Hard Day's Night","1964","Pop Rock"],
    ["The Beatles","Help!","1965","Pop Rock"],
    ["The Beatles","Let It Be","1970","Pop Rock"],
    ["The Beatles","Meet the Beatles!","1964","Rock"]]},
  {id:"ro-spring", r:"rock", n:"Heartland rock", x:2361, y:1770, to:["ro-in","co-americana"], al:[
    ["Bruce Springsteen","Born to Run","1975","Rock"],
    ["Bruce Springsteen","Darkness on the Edge of Town","1978","Rock"],
    ["Bruce Springsteen","Born in the U.S.A.","1984","Rock"],
    ["Bruce Springsteen","Nebraska","1982","Folk Rock"]]},
  {id:"ro-soft", r:"rock", n:"Soft and yacht rock", x:2492, y:1789, to:["ro-in"], al:[
    ["Fleetwood Mac","Fleetwood Mac","1975","Rock"],
    ["Eagles","Eagles","1972","Rock"],
    ["Steely Dan","Can't Buy a Thrill","1972","Rock"],
    ["Steely Dan","Aja","1977","Jazz Rock"]]},
  {id:"ro-elton", r:"rock", n:"Piano rock", x:2448, y:1648, to:["ro-soft"], al:[
    ["Ben Folds","Rockin' the Suburbs","2001","Piano Rock / Alternative"],
    ["Elton John","Goodbye Yellow Brick Road","1973","Pop Rock"],
    ["Billy Joel","An Innocent Man","","pop / classic rock"],
    ["Elton John","Honky Château","1972","Piano Rock"]]},
  {id:"ro-petty", r:"rock", n:"Heartland, sunnier", x:2227, y:1731, to:["ro-spring"], al:[
    ["Tom Petty","Full Moon Fever","1989","Heartland Rock"],
    ["Tom Petty and the Heartbreakers","Damn the Torpedoes","1979","Rock"],
    ["Tom Petty","Wildflowers","1994","Rock"],
    ["Bruce Springsteen","The Wild, the Innocent & the E Street Shuffle","1973","Heartland Rock"]]},
  {id:"ro-beat2", r:"rock", n:"Studio Beatles", x:2121, y:1855, to:["ro-beat"], al:[
    ["The Beatles","Revolver","1966","Rock"],
    ["The Beatles","Sgt. Pepper's Lonely Hearts Club Band","1967","Rock"],
    ["The Beatles","The Beatles (White Album)","1968","Rock"]]},
  {id:"ro-beat3", r:"rock", n:"After the Beatles", x:2009, y:1958, to:["ro-beat2"], al:[
    ["John Lennon","Imagine","1971","Rock"],
    ["George Harrison","All Things Must Pass","1970","Folk Rock"],
    ["John Lennon","Plastic Ono Band","1970","Rock"],
    ["Paul McCartney & Linda McCartney","Ram","1971","Pop Rock"]]},
  {id:"ro-glam", r:"rock", n:"Glam and art rock core", k:"core", x:2081, y:1701, to:["ro-beat2"], al:[
    ["David Bowie","The Rise and Fall of Ziggy Stardust and the Spiders from Mars","1972","Glam Rock"],
    ["T. Rex","Electric Warrior","1971","Glam Rock"],
    ["Lou Reed","Transformer","1972","Glam Rock"],
    ["Roxy Music","For Your Pleasure","1973","Glam Rock"]]},
  {id:"ro-bowie", r:"rock", n:"Bowie beyond glam", x:1949, y:1774, to:["ro-glam"], al:[
    ["David Bowie","Hunky Dory","1971","Glam Rock"],
    ["David Bowie","Station to Station","1976","Art Rock"],
    ["David Bowie","Low","1977","Art Rock"],
    ["David Bowie","★ [Blackstar]","2016","Art Rock"]]},
  {id:"ro-eno", r:"rock", n:"Art rock", x:2023, y:1562, to:["ro-glam"], al:[
    ["Roxy Music","Avalon","1982","Sophisti-Pop"],
    ["Eno","Here Come the Warm Jets","1974","Glam Rock"],
    ["Eno","Another Green World","1975","Art Rock"],
    ["Sparks","Kimono My House","1974","Glam Rock"]]},
  {id:"ro-velvet", r:"rock", n:"Velvet Underground", x:2170, y:1570, to:["ro-glam","em-proto","in-postpunk"], al:[
    ["The Velvet Underground & Nico","The Velvet Underground & Nico","1967","Art Rock"],
    ["The Velvet Underground","The Velvet Underground","1969","Art Rock"],
    ["The Velvet Underground","Loaded","1970","Rock"],
    ["The Velvet Underground","White Light/White Heat","1968","Proto-Punk"]]},
  {id:"ro-50s", r:"rock", n:"Rock and roll core", k:"core", x:2573, y:1691, to:["ro-core"], al:[
    ["Chuck Berry","The Great Twenty-Eight","1982","Rock & Roll"],
    ["Elvis Presley","Elvis Presley","1956","Rock & Roll"],
    ["Little Richard","Here's Little Richard","1957","Rock & Roll"],
    ["Buddy Holly","20 Golden Greats","1978","Rock & Roll"]]},
  {id:"ro-50s2", r:"rock", n:"First-wave rockers", x:2509, y:1536, to:["ro-50s"], al:[
    ["Elvis Presley","The Sun Sessions","1976","Rock & Roll"],
    ["Jerry Lee Lewis","All Killer, No Filler: The Anthology","1993","Rock and Roll"],
    ["Bo Diddley","Bo Diddley / Go Bo Diddley","","Rock & Roll"]]},
  {id:"ro-stones", r:"rock", n:"Blues-soaked rock", x:2683, y:1753, to:["ro-core"], al:[
    ["The Rolling Stones","Let It Bleed","1969","Rock"],
    ["The Rolling Stones","Sticky Fingers","1971","Rock"],
    ["The Rolling Stones","Beggars Banquet","1968","Rock"],
    ["The Rolling Stones","Aftermath","1966","Blues Rock"]]},
  {id:"ro-stones2", r:"rock", n:"Swagger", x:2749, y:1618, to:["ro-stones"], al:[
    ["Rod Stewart","Every Picture Tells a Story","1971","Rock"],
    ["The Rolling Stones","Some Girls","1978","Blues Rock"],
    ["Aerosmith","Rocks","1976","Hard Rock"]]},
  {id:"ro-zep", r:"rock", n:"Heavy blues", x:2766, y:1848, to:["ro-core"], al:[
    ["Led Zeppelin","Led Zeppelin II","1969","Hard Rock"],
    ["Led Zeppelin","Led Zeppelin","1969","Hard Rock"],
    ["Led Zeppelin","Physical Graffiti","1975","Hard Rock"],
    ["Led Zeppelin","Houses of the Holy","1973","Hard Rock"]]},
  {id:"ro-hard", r:"rock", n:"Hard rock", x:2902, y:1783, to:["ro-zep","me-in"], al:[
    ["AC/DC","Back in Black","1980","Hard Rock"],
    ["Guns N' Roses","Appetite for Destruction","1987","Hard Rock"],
    ["Van Halen","Van Halen","1978","Hard Rock"],
    ["AC/DC","Highway To Hell","1979","Hard Rock"]]},
  {id:"ro-arena", r:"rock", n:"Arena rock", x:2906, y:1637, to:["ro-hard"], al:[
    ["Queen","A Night at the Opera","1975","Rock"],
    ["Boston","Boston","1976","Rock"],
    ["Meat Loaf","Bat Out Of Hell","1977","Rock"],
    ["KISS","Alive!","1975","Hard Rock"]]},
  {id:"ro-arena2", r:"rock", n:"Eighties arena", x:2971, y:1510, to:["ro-arena"], al:[
    ["Bon Jovi","Slippery When Wet","1986","Hard Rock"],
    ["Def Leppard","Hysteria","1987","Hard Rock"],
    ["Van Halen","1984","1984","Hard Rock"],
    ["Guns N' Roses","Use Your Illusion I","1991","Hard Rock"]]},
  {id:"ro-who", r:"rock", n:"Mod rock", x:2721, y:1965, to:["ro-core"], al:[
    ["The Who","Live at Leeds","1970","Hard Rock"],
    ["The Who","Tommy","1969","Rock Opera"],
    ["The Who","The Who Sell Out","1967","Freakbeat"]]},
  {id:"ro-kinks", r:"rock", n:"British eccentrics", x:2882, y:1966, to:["ro-who"], al:[
    ["The Kinks","The Kinks Are the Village Green Preservation Society","1968","Pop Rock"],
    ["The Kinks","Something Else by The Kinks","1967","Baroque Pop"],
    ["Harry Nilsson","Nilsson Schmilsson","1971","Pop Rock"],
    ["Todd Rundgren","Something/Anything?","1972","Pop Rock"]]},
  {id:"ro-power", r:"rock", n:"Power pop", x:3021, y:2022, to:["ro-kinks","in-jangle"], al:[
    ["Big Star","#1 Record","1972","Power Pop"],
    ["Big Star","Radio City","1974","Power Pop"],
    ["Semisonic","Feeling Strangely Fine (20th Anniversary Edition)","","power pop / pop"],
    ["Big Star","3rd","1978","Pop Rock"]]},
  {id:"ro-psych", r:"rock", n:"Psychedelic core", k:"core", x:2645, y:2085, to:["ro-core"], al:[
    ["The Jimi Hendrix Experience","Are You Experienced","1967","Psychedelic Rock"],
    ["The Doors","The Doors","1967","Rock"],
    ["The Zombies","Odessey and Oracle","1968","Psychedelic Pop"],
    ["Jefferson Airplane","Surrealistic Pillow","1967","Psychedelic Rock"]]},
  {id:"ro-tame", r:"rock", n:"Modern psych", x:2801, y:2063, to:["ro-psych"], al:[
    ["Tame Impala","Currents","2015","Neo-Psychedelia"],
    ["Magdalena Bay","Imaginal Disk","2024","Neo-Psychedelia"],
    ["Lil Yachty","Let's Start Here.","2023","Psychedelic Rock / Alternative"],
    ["Portraits Of Tracy","Q: From Where Do Our Primal Instincts Originate? A: MTV!","","indie rock / neo-psychedelia"]]},
  {id:"ro-psych2", r:"rock", n:"Guitar odysseys", x:2781, y:2188, to:["ro-psych"], al:[
    ["The Jimi Hendrix Experience","Axis: Bold as Love","1967","Psychedelic Rock"],
    ["Jimi Hendrix","Electric Ladyland","1968","Psychedelic Rock"],
    ["Cream","Disraeli Gears","1967","Psychedelic Rock"],
    ["Santana","Abraxas","1970","Latin Rock"]]},
  {id:"ro-psych3", r:"rock", n:"Acid and garage", x:2668, y:2243, to:["ro-psych"], al:[
    ["Various Artists","Nuggets: Original Artyfacts from the First Psychedelic Era, 1965-1968","1972","Garage Rock"],
    ["Love","Forever Changes","1967","Psychedelic Rock"],
    ["Pink Floyd","The Piper at the Gates of Dawn","1967","Psychedelic Rock"],
    ["Dr. John, the Night Tripper","Gris-Gris","1968","Psychedelic Soul"]]},
  {id:"ro-blues", r:"rock", n:"Blues rock", x:2915, y:2251, to:["ro-psych2","bl-core"], al:[
    ["Janis Joplin","Pearl","1971","Blues Rock"],
    ["Derek and the Dominos","Layla and Other Assorted Love Songs","1970","Rock"],
    ["The Allman Brothers Band","At Fillmore East","1971","Southern Rock"],
    ["Big Brother and the Holding Company","Cheap Thrills","1968","Blues Rock"]]},
  {id:"ro-south", r:"rock", n:"Southern and swamp rock", x:2851, y:2385, to:["ro-blues"], al:[
    ["Creedence Clearwater Revival","Cosmo's Factory","1970","Swamp Rock"],
    ["Lynyrd Skynyrd","(Pronounced 'Lĕh-'nérd 'Skin-'nérd)","1973","Southern Rock"],
    ["Creedence Clearwater Revival","Willy and the Poor Boys","1969","Roots Rock"],
    ["Dire Straits","Brothers in Arms","1985","Pop Rock"]]},
  {id:"ro-prog", r:"rock", n:"Prog core", k:"core", x:2543, y:2229, to:["ro-psych"], al:[
    ["Pink Floyd","The Dark Side of the Moon","1973","Progressive Rock"],
    ["King Crimson","In the Court of the Crimson King","1969","Progressive Rock"],
    ["Yes","Close to the Edge","1972","Symphonic Prog"],
    ["Rush","Moving Pictures","1981","Progressive Rock"]]},
  {id:"ro-floyd", r:"rock", n:"More Floyd", x:2583, y:2382, to:["ro-prog"], al:[
    ["Pink Floyd","Animals","1977","Progressive Rock"],
    ["Pink Floyd","The Wall","1979","Progressive Rock"],
    ["Pink Floyd","Wish You Were Here","1975","Progressive Rock"]]},
  {id:"ro-prog2", r:"rock", n:"Deeper prog", x:2445, y:2351, to:["ro-prog"], al:[
    ["Supertramp","Breakfast In America","1979","Rock"],
    ["King Crimson","Red","1974","Progressive Rock"],
    ["Genesis","Selling England by the Pound","1973","Progressive Rock"]]},
  {id:"ro-radio", r:"rock", n:"Art-damaged alternative", x:2484, y:2026, to:["ro-alt","el-idm"], al:[
    ["Radiohead","In Rainbows","2007","Art Rock"],
    ["Radiohead","The Bends","1995","Alternative Rock"],
    ["Radiohead","Kid A","2000","Art Rock"]]},
  {id:"ro-u2", r:"rock", n:"Stadium alternative", x:2445, y:2147, to:["ro-alt"], al:[
    ["Coldplay","Parachutes","2000","Alternative Rock"],
    ["Coldplay","A Rush of Blood to the Head","2002","Post-Britpop"],
    ["U2","Achtung Baby","1991","Rock"],
    ["Snow Patrol","Eyes Open","","alternative / rock"]]},
  {id:"ro-90s", r:"rock", n:"Nineties radio", x:2333, y:2208, to:["ro-alt"], al:[
    ["The Cranberries","No Need To Argue","1994","Alternative Rock"],
    ["Jeff Buckley","Grace","1994","Alternative Rock"],
    ["R.E.M.","Out Of Time","1991","Alternative Rock"],
    ["Sheryl Crow","Sheryl Crow","1996","Pop Rock"]]},
  {id:"ro-grunge", r:"rock", n:"Grunge core", k:"core", x:2212, y:2162, to:["ro-alt"], al:[
    ["Nirvana","Nevermind","1991","Grunge"],
    ["Pearl Jam","Ten","1991","Grunge"],
    ["Smashing Pumpkins","Siamese Dream","1993","Alternative Rock"],
    ["Hole","Live Through This","1994","Alternative Rock"]]},
  {id:"ro-grunge2", r:"rock", n:"Grunge, rawer", x:2189, y:2314, to:["ro-grunge","in-pix"], al:[
    ["Nirvana","MTV Unplugged in New York","1994","Acoustic Rock"],
    ["Nirvana","In Utero","1993","Grunge"],
    ["Dinosaur Jr.","There Near","","alternative rock / Grunge"]]},
  {id:"ro-rhcp", r:"rock", n:"Funk metal and rap rock", x:2062, y:2179, to:["ro-grunge","hh-beastie"], al:[
    ["Red Hot Chili Peppers","Blood Sugar Sex Magik","1991","Funk Rock"],
    ["Rage Against the Machine","Rage Against the Machine","1992","Rap Metal"],
    ["Red Hot Chili Peppers","Californication","1999","Alternative Rock"],
    ["Linkin Park","Hybrid Theory","2000","Nu Metal/Rock"]]},
  {id:"ro-chr1", r:"rock", n:"Christian alternative", k:"christian", x:2191, y:2019, to:["ro-alt"], al:[
    ["Switchfoot","The Beautiful Letdown","2003","Alternative Rock / Christian Rock"],
    ["DC Talk","Jesus Freak","1995","Christian Rock / Alternative Rock"],
    ["Jars of Clay","Jars of Clay","1995","Christian Rock / Folk Rock"],
    ["Audio Adrenaline","Underdog","1999","Christian Rock"]]},
  {id:"ro-chr2", r:"rock", n:"Christian heartland rock", k:"christian", x:2325, y:1616, to:["ro-spring"], al:[
    ["NEEDTOBREATHE","H A R D L O V E","2016","Christian Rock/Southern Rock"],
    ["Third Day","Time","1999","Christian Rock / Southern Rock"],
    ["Larry Norman","Only Visiting This Planet","1972","Christian Rock"],
    ["Petra","More Power to Ya","1982","Christian Rock"]]},
  {id:"ro-chr3", r:"rock", n:"Christian hard rock", k:"christian", x:3046, y:1819, to:["ro-hard"], al:[
    ["Skillet","Comatose","2006","Christian Rock / Hard Rock"],
    ["Newsboys","Take Me to Your Leader","1996","Contemporary Christian / Rock"],
    ["Jeremy Camp","Restored","2004","Contemporary Christian / Rock"],
    ["Building 429","Building 429","2002","Contemporary Christian / Rock"]]},
  {id:"ro-chr4", r:"rock", n:"Southern gospel", k:"christian", x:2636, y:1545, to:["ro-50s"], al:[
    ["Elvis Presley","How Great Thou Art","1967","Gospel / Southern Gospel"],
    ["Elvis Presley","His Hand in Mine","1960","Gospel / Southern Gospel"],
    ["Bill Gaither Trio","The King Is Coming","1970","Southern Gospel"]]},
  {id:"me-in", r:"metal", n:"Metal", k:"entry", x:1989, y:1160, to:["ro-zep"], al:[
    ["Black Sabbath","Paranoid","1970","Heavy Metal"],
    ["Metallica","Metallica (The Black Album)","1991","Heavy Metal"]]},
  {id:"me-core", r:"metal", n:"Metal core", k:"core", x:1848, y:1096, to:["me-in"], al:[
    ["Black Sabbath","Black Sabbath","1970","Heavy Metal"],
    ["Metallica","Master of Puppets","1986","Thrash Metal"],
    ["Motörhead","Ace of Spades","1980","Heavy Metal"],
    ["Iron Maiden","The Number of the Beast","1982","Heavy Metal"]]},
  {id:"me-alt", r:"metal", n:"Alternative metal", x:2009, y:1310, to:["me-in"], al:[
    ["Deftones","White Pony","2000","Alternative Metal"],
    ["Linkin Park","Meteora","2003","Nu Metal/Rock"],
    ["Evanescence","Fallen","2003","Rock/Alternative"]]},
  {id:"me-thrash", r:"metal", n:"Thrash", x:1809, y:950, to:["me-core"], al:[
    ["Metallica","Ride the Lightning","1984","Thrash Metal"],
    ["Slayer","Reign in Blood","1986","Thrash Metal"],
    ["Metallica","...And Justice For All","1988","Metal"]]},
  {id:"me-doom", r:"metal", n:"Doom", x:1708, y:1155, to:["me-core"], al:[
    ["Black Sabbath","Master of Reality","1971","Heavy Metal"],
    ["Sleep","Dopesmoker","2003","Stoner Doom Metal"]]},
  {id:"me-death", r:"metal", n:"Death metal", x:1919, y:851, to:["me-thrash"], al:[
    ["Death","Symbolic","1995","Technical Death Metal"]]},
  {id:"me-gaze", r:"metal", n:"Blackgaze", k:"entry", x:1609, y:1264, to:["me-doom","in-gaze"], al:[
    ["Deafheaven","Infinite Granite","2021","Shoegaze"],
    ["Alcest","Écailles de lune","2010","Blackgaze"],
    ["Deafheaven","Sunbather","2013","Blackgaze"]]},
  {id:"me-ind", r:"metal", n:"Industrial rock", x:1914, y:1425, to:["me-alt","el-indust"], al:[
    ["Nine Inch Nails","Pretty Hate Machine","1989","Electro-Industrial"],
    ["Nine Inch Nails","The Downward Spiral","1994","Industrial Rock"]]},
  {id:"me-chr", r:"metal", n:"Christian metal", k:"christian", x:2124, y:1093, to:["me-in"], al:[
    ["Stryper","To Hell with the Devil","1986","Christian Metal"],
    ["P.O.D.","Satellite","2001","Christian Rock / Nu Metal"]]},
  {id:"po-in", r:"pop", n:"Pop", k:"entry", x:601, y:3513, to:["in-pop"], al:[
    ["Olivia Rodrigo","SOUR","2021","Pop Rock / Pop"],
    ["Bruno Mars","Doo-Wops & Hooligans","2010","Pop"],
    ["Dua Lipa","Future Nostalgia","2020","Pop"],
    ["Taylor Swift","1989","2014","Synthpop"]]},
  {id:"po-core", r:"pop", n:"Pop core", k:"core", x:456, y:3617, to:["po-in"], al:[
    ["Michael Jackson","Thriller","1982","Pop"],
    ["Madonna","The Immaculate Collection","1990","Pop"],
    ["Lorde","Melodrama","2017","Alt-Pop"],
    ["ABBA","The Definitive Collection","2001","Pop"]]},
  {id:"po-now", r:"pop", n:"Pop stars now", x:685, y:3363, to:["po-in"], al:[
    ["Sabrina Carpenter","Short n' Sweet","2024","Pop"],
    ["Billie Eilish","WHEN WE ALL FALL ASLEEP, WHERE DO WE GO?","2019","Alt-Pop"],
    ["Billie Eilish","HIT ME HARD AND SOFT","2024","Alternative/Pop"],
    ["Harry Styles","Harry's House","2022","Pop"]]},
  {id:"po-taylor", r:"pop", n:"Taylor Swift", x:745, y:3500, to:["po-in"], al:[
    ["Taylor Swift","Red","2012","Pop"],
    ["Taylor Swift","Lover","2019","Pop"],
    ["Taylor Swift","reputation","2017","Pop"],
    ["Taylor Swift","Midnights","2022","Pop"]]},
  {id:"po-mj", r:"pop", n:"Eighties pop and R&B", x:594, y:3640, to:["po-core","rb-prince"], al:[
    ["Michael Jackson","Off the Wall","1979","Disco"],
    ["Michael Jackson","Bad","1987","Pop"],
    ["Janet Jackson","Control","1986","R&B"],
    ["Michael Jackson","Dangerous","1991","Pop"]]},
  {id:"po-madonna", r:"pop", n:"Madonna", x:540, y:3755, to:["po-core"], al:[
    ["Madonna","Like a Prayer","1989","Pop"],
    ["Madonna","Ray of Light","1998","Electronica"],
    ["Madonna","True Blue","1986","Pop"],
    ["Madonna","Like A Virgin","1984","Pop"]]},
  {id:"po-90s", r:"pop", n:"Teen pop", x:406, y:3761, to:["po-core"], al:[
    ["Britney Spears","...Baby One More Time","1999","Pop"],
    ["Backstreet Boys","Millennium","1999","Pop"],
    ["Spice Girls","Spice","1996","Pop"],
    ["Britney Spears","Blackout","2007","Electropop"]]},
  {id:"po-diva", r:"pop", n:"Big voices", x:304, y:3680, to:["po-core"], al:[
    ["Adele","21","2011","Pop"],
    ["Whitney Houston & Various Artists","The Bodyguard [OST]","1992","Pop/Soundtrack"],
    ["Adele","25","2015","Pop/Soul"],
    ["Céline Dion","Falling Into You","1996","Pop"]]},
  {id:"po-baroque", r:"pop", n:"Baroque pop core", k:"core", x:329, y:3527, to:["po-core","ro-beat2"], al:[
    ["The Beach Boys","Pet Sounds","1966","Pop Rock"],
    ["Brian Wilson","SMiLE","2004","Baroque Pop"],
    ["The Beach Boys","The Beach Boys Today!","1965","Pop Rock"],
    ["Phil Spector","Back to Mono (1958-1969)","1991","Pop"]]},
  {id:"po-60s", r:"pop", n:"Sixties pop and girl groups", x:192, y:3465, to:["po-baroque","rb-motown"], al:[
    ["Dusty Springfield","Dusty in Memphis","1969","Soul"],
    ["The Ronettes","Presenting the Fabulous Ronettes featuring Veronica","1964","Brill Building"],
    ["The Beach Boys","Wild Honey","1967","Blue-Eyed Soul"],
    ["Ike & Tina Turner","Proud Mary: The Best of Ike & Tina Turner","1991","R&B/Soul"]]},
  {id:"po-80s", r:"pop", n:"Eighties pop", x:648, y:3862, to:["po-madonna"], al:[
    ["Cyndi Lauper","She's So Unusual","1983","Pop"],
    ["George Michael","Faith","1987","Pop"],
    ["Lionel Richie","Can't Slow Down","1983","Pop/R&B"],
    ["Janet Jackson","Rhythm Nation 1814","1989","New Jack Swing"]]},
  {id:"po-80s2", r:"pop", n:"Eighties power", x:798, y:3837, to:["po-80s"], al:[
    ["Bonnie Tyler","Faster Than the Speed of Night","","rock / Pop rock"],
    ["Tina Turner","Private Dancer","1984","Rock/Pop"],
    ["Phil Collins","No Jacket Required","1985","Pop/Rock"],
    ["Phil Collins","Face Value","1981","Pop/Rock"]]},
  {id:"po-synth", r:"pop", n:"Synthpop core", k:"core", x:696, y:4003, to:["po-80s","in-newwave"], al:[
    ["Tears for Fears","Songs from the Big Chair","","new wave / synthpop"],
    ["Depeche Mode","Violator","1990","Synthpop"],
    ["Pet Shop Boys","Actually","1987","Synthpop"],
    ["Soft Cell","Non-Stop Erotic Cabaret","1981","New Wave Electronics"]]},
  {id:"po-synth2", r:"pop", n:"Dance-rock and New Romantics", x:577, y:4076, to:["po-synth"], al:[
    ["New Order","Power, Corruption & Lies","1983","Synthpop"],
    ["New Order","Technique","1989","Alternative Dance"],
    ["Visage","Visage","1980","New Romantic"],
    ["Trans-X","Living on Video","1983","Synth Disco"]]},
  {id:"po-stage", r:"pop", n:"Theatrical pop", x:239, y:3821, to:["po-diva"], al:[
    ["RAYE","THIS MUSIC MAY CONTAIN HOPE.","","pop / Theatrical jazz"],
    ["Lady Gaga & Bradley Cooper","A Star Is Born Soundtrack","2018","Pop/Soundtrack"]]},
  {id:"po-alt", r:"pop", n:"Alt pop", x:535, y:3311, to:["po-now"], al:[
    ["Lana Del Rey","Norman Fucking Rockwell!","2019","Singer-Songwriter"],
    ["The 1975","The 1975","2013","Indie Pop / Alternative Rock"],
    ["Lana Del Rey","Born to Die","2012","Alternative/Pop"],
    ["LANY","LANY","2017","Dream Pop / Alternative Pop"]]},
  {id:"po-group", r:"pop", n:"Boy bands, grown up", x:678, y:3208, to:["po-now"], al:[
    ["Harry Styles","Fine Line","2019","Pop Rock"],
    ["One Direction","FOUR","2014","Pop"]]},
  {id:"po-alt2", r:"pop", n:"Genre-mash pop", x:442, y:3422, to:["po-alt"], al:[
    ["Jon Bellion","The Human Condition","2016","Pop / Hip-Hop"],
    ["twenty øne piløts","Blurryface","2015","Alternative"],
    ["Imagine Dragons","Smoke + Mirrors","2015","Pop Rock / Alternative Rock"],
    ["blackbear","deadroses","2015","Alternative R&B / Pop"]]},
  {id:"po-radio", r:"pop", n:"2010s radio pop", x:949, y:3280, to:["po-dance"], al:[
    ["Ariana Grande","thank u, next","2019","Pop"],
    ["Rihanna","Good Girl Gone Bad","2007","R&B/Pop"],
    ["Doja Cat","Planet Her","2021","Pop/Hip-Hop"],
    ["Dua Lipa","Dua Lipa","2017","Pop"]]},
  {id:"po-rock", r:"pop", n:"Pop rock", x:797, y:3253, to:["po-now","em-poppunk"], al:[
    ["Remi Wolf","Mud","","Alt pop / Pop rock"],
    ["Avril Lavigne","Let Go","2002","Pop Rock"],
    ["No Doubt","Tragic Kingdom","1995","Ska/Rock"],
    ["The Script","#3","2012","Pop Rock"]]},
  {id:"po-dance", r:"pop", n:"Dance pop", x:846, y:3395, to:["po-now"], al:[
    ["Robyn","Body Talk","2010","Pop"],
    ["Lady Gaga","The Fame (Monster)","2008","Pop"],
    ["Lady Gaga","Born This Way","2011","Electropop"]]},
  {id:"po-art", r:"pop", n:"Art pop core", k:"core", x:385, y:3268, to:["po-alt"], al:[
    ["Caroline Polachek","Pang","","art pop / alternative rnb"],
    ["Kate Bush","Hounds of Love","1985","Art Pop"],
    ["Björk","Post","1995","Art Pop"],
    ["Björk","Homogenic","1997","Art Pop"]]},
  {id:"po-art2", r:"pop", n:"Deeper art pop", x:235, y:3280, to:["po-art"], al:[
    ["Björk","Vespertine","2001","Art Pop"],
    ["Lorde","Virgin","2025","Art Pop"],
    ["Peter Gabriel","So","1986","Pop Rock"],
    ["The Femcels","I Have to get Hotter","","experimental / twee pop"]]},
  {id:"po-fiona", r:"pop", n:"Piano and nerve", x:354, y:3122, to:["po-art","fo-women"], al:[
    ["Fiona Apple","When the Pawn...","1999","Alternative Rock"],
    ["Fiona Apple","The Idler Wheel...","2012","Alternative Rock"],
    ["Fiona Apple","Extraordinary Machine","2005","Piano Rock"],
    ["Tori Amos","Little Earthquakes","1992","Alternative Rock"]]},
  {id:"po-regina", r:"pop", n:"Anti-folk piano", x:455, y:3012, to:["po-fiona","fo-newfolk"], al:[
    ["Regina Spektor","Begin to Hope","2006","Anti-Folk/Indie Pop"],
    ["Regina Spektor","Far","2009","Indie Pop / Singer-Songwriter"],
    ["Regina Spektor","What We Saw From The Cheap Seats","","indie / Folk pop"]]},
  {id:"po-hyper", r:"pop", n:"Hyperpop core", k:"core", x:921, y:3533, to:["po-dance"], al:[
    ["Charli XCX","BRAT","2024","Dance Pop / Electronic"],
    ["Charli xcx","how i'm feeling now","","hyperpop / bubblegum bass"],
    ["SOPHIE","OIL OF EVERY PEARL'S UN-INSIDES","2018","Hyperpop"],
    ["100 gecs","1000 gecs","2019","Bubblegum Bass"]]},
  {id:"po-hyper2", r:"pop", n:"Digicore", x:1068, y:3550, to:["po-hyper"], al:[
    ["underscores","U","","electropop / dance-pop"],
    ["brakence","hypochondriac","2022","Hyperpop / Emo Rap"],
    ["2hollis","Pirouette","","Hyperpop / Electropop"],
    ["Jane Remover","Revengeseekerz","2025","Glitch Pop / Digicore"]]},
  {id:"po-hyper3", r:"pop", n:"Club hyperpop", x:953, y:3680, to:["po-hyper","el-garage"], al:[
    ["PinkPantheress","To Hell with It","2021","UK Garage / Bedroom Pop"],
    ["Cowgirl Clue","Total Freedom","2025","Hyperpop / Electroclash"],
    ["Ninajirachi","I Love My Computer","2025","Hyperpop / UK Bass"],
    ["A.G. Cook","7G","2020","PC Music"]]},
  {id:"po-hyper4", r:"pop", n:"Glitch pop", x:1103, y:3408, to:["po-hyper2","in-dreamcore"], al:[
    ["Tiffany Day","HALO","","electropop / electro house"],
    ["Sweet Trip","Velocity : Design : Comfort.","2003","Glitch Pop"],
    ["brakence","marroW","","Hyperpop / Alt r&b"],
    ["Leroy","STATUS UPDATE MUSIC","","dariacore / Hard Dance"]]},
  {id:"po-chr1", r:"pop", n:"Christian pop", k:"christian", x:720, y:3625, to:["po-in"], al:[
    ["Lauren Daigle","Look Up Child","2018","Contemporary Christian / Pop"],
    ["Amy Grant","Lead Me On","1988","Contemporary Christian / Pop"],
    ["Amy Grant","Age to Age","1982","Contemporary Christian / Pop"],
    ["for KING & COUNTRY","Burn the Ships","2018","Contemporary Christian / Pop"]]},
  {id:"po-chr2", r:"pop", n:"Christian radio pop", k:"christian", x:154, y:3658, to:["po-diva"], al:[
    ["MercyMe","Almost There","2001","Contemporary Christian / Pop"],
    ["Steven Curtis Chapman","Speechless","1999","Contemporary Christian / Pop"],
    ["Casting Crowns","Lifesong","2005","Contemporary Christian / Worship"],
    ["Nichole Nordeman","Wide Eyed","1998","Contemporary Christian / Pop"]]},
  {id:"po-chr3", r:"pop", n:"Worship classics", k:"christian", x:508, y:3922, to:["po-80s"], al:[
    ["Hillsong","Shout to the Lord","1996","Worship"],
    ["Michael W. Smith","Worship","2001","Contemporary Christian / Worship"],
    ["Chris Tomlin","Arriving","2004","Worship"],
    ["Passion","Passion: How Great Is Our God","2010","Worship"]]},
  {id:"po-chr4", r:"pop", n:"Modern worship", k:"christian", x:546, y:3163, to:["po-alt"], al:[
    ["Hillsong United","Zion","2013","Worship"],
    ["Bethel Music","You Make Me Brave","2014","Worship"],
    ["Cory Asbury","Reckless Love","2018","Worship"],
    ["Elevation Worship","Here As In Heaven","2016","Worship"]]},
  {id:"po-chr5", r:"pop", n:"Inspirational pop", k:"christian", x:939, y:3880, to:["po-80s2"], al:[
    ["Sandi Patty","Songs from the Heart","1984","Contemporary Christian / Pop"],
    ["The Imperials","Priority","1980","Southern Gospel / CCM"],
    ["Chris Tomlin","Never Lose Sight","2016","Christian/Worship"]]},
  {id:"rb-in", r:"soul", n:"Soul", k:"entry", x:505, y:4690, to:["po-in"], al:[
    ["Amy Winehouse","Back to Black","2006","Soul"],
    ["Bruno Mars, Anderson .Paak & Silk Sonic","An Evening with Silk Sonic","2021","Soul / Funk / R&B"],
    ["Frank Ocean","Channel Orange","2012","R&B"],
    ["Bruno Mars","24K Magic","2016","Pop/Funk"]]},
  {id:"rb-core", r:"soul", n:"Soul core", k:"core", x:491, y:4527, to:["rb-in"], al:[
    ["Marvin Gaye","What's Going On","1971","Soul"],
    ["Stevie Wonder","Innervisions","1973","Soul"],
    ["Aretha Franklin","I Never Loved a Man the Way I Love You","1967","Soul"],
    ["Otis Redding","Otis Blue","1965","Soul"]]},
  {id:"rb-alt", r:"soul", n:"Alternative R&B core", k:"core", x:626, y:4794, to:["rb-in"], al:[
    ["Frank Ocean","Blonde","2016","R&B"],
    ["Dijon","Baby!","2025","Experimental R&B / Soul"],
    ["SZA","Ctrl","2017","Alternative R&B"],
    ["Steve Lacy","Gemini Rights","2022","Alternative R&B / Funk"]]},
  {id:"rb-neo", r:"soul", n:"Neo-soul core", k:"core", x:365, y:4771, to:["rb-in"], al:[
    ["D'Angelo","Voodoo","2000","Neo-Soul"],
    ["Lauryn Hill","The Miseducation of Lauryn Hill","1998","Neo-Soul"],
    ["Erykah Badu","Baduizm","1997","Neo-Soul"],
    ["Maxwell","BLACKsummers'night","2009","Contemporary R&B"]]},
  {id:"rb-stevie", r:"soul", n:"Stevie Wonder", x:381, y:4622, to:["rb-core"], al:[
    ["Stevie Wonder","Songs in the Key of Life","1976","Soul"],
    ["Stevie Wonder","Talking Book","1972","Soul"],
    ["Stevie Wonder","Music of My Mind","1972","Soul"]]},
  {id:"rb-aretha", r:"soul", n:"Great voices", x:333, y:4497, to:["rb-core"], al:[
    ["Aretha Franklin","Lady Soul","1968","Soul"],
    ["Etta James","At Last!","1960","Soul"],
    ["Aretha Franklin","Young, Gifted and Black","1972","Southern Soul"],
    ["Roberta Flack","First Take","1969","Soul"]]},
  {id:"rb-motown", r:"soul", n:"Motown", x:413, y:4389, to:["rb-core"], al:[
    ["The Temptations","Anthology","1973","Soul"],
    ["Diana Ross & The Supremes","Anthology","2001","Soul"],
    ["Four Tops","Reach Out","1967","Motown Sound"],
    ["Smokey Robinson & The Miracles","Going to a Go-Go","1965","Soul"]]},
  {id:"rb-al", r:"soul", n:"Warm seventies soul", x:557, y:4390, to:["rb-core"], al:[
    ["Bill Withers","Just As I Am","1971","Soul"],
    ["Al Green","I'm Still in Love with You","1972","Southern Soul"],
    ["Al Green","Call Me","1973","Southern Soul"],
    ["Bill Withers","Still Bill","1972","Soul"]]},
  {id:"rb-funk", r:"soul", n:"Funk core", k:"core", x:652, y:4523, to:["rb-core"], al:[
    ["Sly and the Family Stone","Stand!","1969","Funk"],
    ["Parliament","Mothership Connection","1975","P-Funk"],
    ["James Brown","Star Time","1991","Funk"],
    ["Funkadelic","Maggot Brain","1971","Funk"]]},
  {id:"rb-sam", r:"soul", n:"Soul roots", x:305, y:4284, to:["rb-motown","bl-core"], al:[
    ["Sam Cooke","Portrait of a Legend 1951-1964","2003","Soul"],
    ["Ray Charles","The Birth of Soul","1991","R&B"],
    ["Sam Cooke","Live at the Harlem Square Club, 1963","1985","Soul"],
    ["Otis Redding","Complete & Unbelievable: The Otis Redding Dictionary of Soul","1966","Deep Soul"]]},
  {id:"rb-marvin", r:"soul", n:"Slow-burn soul", x:575, y:4242, to:["rb-al"], al:[
    ["Marvin Gaye","Let's Get It On","1973","Smooth Soul"],
    ["Curtis Mayfield","Superfly","1972","Soul"],
    ["Curtis Mayfield","Curtis","1970","Chicago Soul"],
    ["Marvin Gaye","Here, My Dear","1978","Smooth Soul"]]},
  {id:"rb-psych", r:"soul", n:"Psychedelic soul", x:467, y:4138, to:["rb-marvin"], al:[
    ["Minnie Riperton","Perfect Angel","","soul"],
    ["Isaac Hayes","Hot Buttered Soul","1969","Progressive Soul"],
    ["Linda Lewis","Fathoms Deep","","Soul"],
    ["Michael Kiwanuka","Fudge","","Psychedelic soul"]]},
  {id:"rb-funk2", r:"soul", n:"Deeper funk", x:741, y:4401, to:["rb-funk","af-afrobeat"], al:[
    ["Sly and the Family Stone","There's a Riot Goin' On","1971","Funk"],
    ["The Meters","Look-Ka Py Py","1969","Funk"],
    ["Funkadelic","One Nation Under a Groove","1978","Funk Rock"],
    ["Sly & the Family Stone","Greatest Hits","1970","Funk"]]},
  {id:"rb-funk3", r:"soul", n:"Horns and grooves", x:807, y:4552, to:["rb-funk"], al:[
    ["Earth, Wind & Fire","That's the Way of the World","1975","Funk"],
    ["The Isley Brothers","3 + 3","1973","Funk"],
    ["James Brown","Live at the Apollo","1963","Soul"],
    ["James Brown","Sex Machine","1970","Funk"]]},
  {id:"rb-prince", r:"soul", n:"Prince", k:"core", x:700, y:4660, to:["rb-funk"], al:[
    ["Prince and the Revolution","Purple Rain","1984","Pop Rock"],
    ["Prince","Sign o' the Times","1987","Pop Rock"],
    ["Prince","1999","1982","Pop Rock"],
    ["Prince","Dirty Mind","1980","Minneapolis Sound"]]},
  {id:"rb-disco", r:"soul", n:"Disco core", k:"core", x:930, y:4467, to:["rb-funk3","po-dance"], al:[
    ["Various Artists","Saturday Night Fever","1977","Disco"],
    ["CHIC","Risqué","1979","Disco"],
    ["Diana Ross","Diana","1980","Disco"],
    ["Donna Summer","Bad Girls","1979","Disco"]]},
  {id:"rb-neo2", r:"soul", n:"Neo-soul, deeper", x:489, y:4846, to:["rb-neo","hh-native"], al:[
    ["D'Angelo","Brown Sugar","1995","Neo-Soul"],
    ["Erykah Badu","Mama's Gun","2000","Neo-Soul"],
    ["D'Angelo and The Vanguard","Black Messiah","2014","Neo-Soul"],
    ["The Roots","Things Fall Apart","1999","East Coast Hip Hop"]]},
  {id:"rb-quiet", r:"soul", n:"Quiet storm", x:374, y:4924, to:["rb-neo"], al:[
    ["Sade","Diamond Life","1984","Sophisti-Pop"],
    ["Sade","Promise","","soul / Sophisti-Pop"],
    ["Sade","Love Deluxe","1992","Sophisti-Pop"],
    ["Anita Baker","Rapture","1986","Smooth Soul"]]},
  {id:"rb-lux", r:"soul", n:"Eighties soul", x:467, y:5043, to:["rb-quiet"], al:[
    ["Whitney Houston","Whitney Houston","1985","Pop"],
    ["Luther Vandross","Never Too Much","1981","Smooth Soul"],
    ["Rufus & Chaka Khan","Ask Rufus","1977","Funk"],
    ["Whitney Houston","Whitney","1987","Pop/R&B"]]},
  {id:"rb-90s", r:"soul", n:"Nineties R&B", x:212, y:4725, to:["rb-neo"], al:[
    ["TLC","CrazySexyCool","1994","R&B"],
    ["Aaliyah","One in a Million","1996","Contemporary R&B"],
    ["Mary J. Blige","My Life","1994","R&B"],
    ["Mary J. Blige","What's the 411?","1992","Contemporary R&B"]]},
  {id:"rb-90s2", r:"soul", n:"R&B on the radio", x:148, y:4862, to:["rb-90s"], al:[
    ["Destiny's Child","The Writing's on the Wall","1999","Contemporary R&B"],
    ["Boyz II Men","II","1994","Contemporary R&B"],
    ["Mariah Carey","The Emancipation of Mimi","2005","Contemporary R&B"],
    ["Mariah Carey","Daydream","1995","Pop"]]},
  {id:"rb-90s3", r:"soul", n:"2000s R&B", x:187, y:5006, to:["rb-90s2"], al:[
    ["USHER","Confessions","2004","Contemporary R&B"],
    ["Alicia Keys","The Diary of Alicia Keys","2003","Contemporary R&B"],
    ["Janet","The Velvet Rope","1997","Contemporary R&B"],
    ["Kelis","Kaleidoscope","1999","Contemporary R&B"]]},
  {id:"rb-bey", r:"soul", n:"Modern R&B statements", x:64, y:4681, to:["rb-90s"], al:[
    ["Beyoncé","Lemonade","2016","Pop"],
    ["Beyoncé","Beyoncé","2013","R&B"],
    ["Solange","A Seat at the Table","2016","Neo-Soul"],
    ["Rihanna","Anti","2016","R&B"]]},
  {id:"rb-alt2", r:"soul", n:"Alternative R&B, stranger", x:776, y:4827, to:["rb-alt"], al:[
    ["Dijon","Absolutely","2021","Alternative R&B / Soul"],
    ["Nick Hakim","Green Twins","2017","Alternative R&B / Soul"],
    ["Bricknasty","BLACKS LAW","2025","Neo-Soul"],
    ["James Blake","The Colour in Anything","2016","Alternative R&B / Electronic"]]},
  {id:"rb-weeknd", r:"soul", n:"Dark R&B", x:652, y:4942, to:["rb-alt"], al:[
    ["SZA","SOS","2022","R&B"],
    ["The Weeknd","After Hours","2020","Pop"],
    ["The Weeknd","Starboy","2016","Pop / R&B"],
    ["The Weeknd","Beauty Behind the Madness","2015","Alternative R&B"]]},
  {id:"rb-g1", r:"soul", n:"Gospel roots", k:"christian", x:156, y:4267, to:["rb-sam"], al:[
    ["Sam Cooke & The Soul Stirrers","Sam Cooke with the Soul Stirrers","1957","Gospel Quartet"],
    ["Mahalia Jackson","Live at Newport 1958","1958","Gospel"],
    ["Sister Rosetta Tharpe","Gospel Train","1956","Gospel / Blues"],
    ["Rev. James Cleveland and the Angelic Choir","Peace Be Still","1963","Gospel"]]},
  {id:"rb-g2", r:"soul", n:"Soul singers in church", k:"christian", x:191, y:4444, to:["rb-aretha"], al:[
    ["Aretha Franklin","Amazing Grace","1972","Gospel"],
    ["Al Green","I’ll Rise Again","1983","Gospel / Soul"],
    ["The Staple Singers","Will the Circle Be Unbroken","1972","Gospel / Soul"],
    ["Mavis Staples","Have a Little Faith","2004","Gospel / Soul"]]},
  {id:"rb-g3", r:"soul", n:"Seventies gospel", k:"christian", x:717, y:4197, to:["rb-marvin"], al:[
    ["Andraé Crouch & The Disciples","Live in London","1978","Gospel / Soul"],
    ["Andraé Crouch","Take Me Back","1975","Gospel / Soul"],
    ["Walter Hawkins & The Love Center Choir","Love Alive","1975","Gospel"],
    ["The Clark Sisters","You Brought the Sunshine","1981","Gospel"]]},
  {id:"rb-g4", r:"soul", n:"Contemporary gospel", k:"christian", x:153, y:4587, to:["rb-90s"], al:[
    ["Mary Mary","Thankful","2000","Gospel / R&B"],
    ["Kirk Franklin","The Nu Nation Project","1998","Gospel / R&B"],
    ["Yolanda Adams","Mountain High… Valley Low","1999","Gospel / R&B"],
    ["Kirk Franklin","God’s Property from Kirk Franklin’s Nu Nation","1997","Gospel / Hip-Hop"]]},
  {id:"rb-g5", r:"soul", n:"Smooth gospel", k:"christian", x:586, y:5130, to:["rb-lux"], al:[
    ["BeBe & CeCe Winans","BeBe & CeCe Winans","1988","Gospel / R&B"],
    ["CeCe Winans","Throne Room","2003","Gospel / Contemporary Gospel"],
    ["Fred Hammond","The Inner Court","1995","Gospel / R&B"],
    ["The Winans","Let My People Go","1985","Gospel / R&B"]]},
  {id:"rb-g6", r:"soul", n:"Gospel choirs", k:"christian", x:918, y:4654, to:["rb-funk3"], al:[
    ["Richard Smallwood","Testimony","1996","Gospel"],
    ["Hezekiah Walker","Azusa: The Next Generation","1994","Gospel / Choir"],
    ["Donald Lawrence & The Tri-City Singers","Bible Stories","2007","Gospel / Choir"],
    ["John P. Kee & New Life","Show Up!","1999","Gospel / Choir"]]},
  {id:"rb-g7", r:"soul", n:"Modern gospel", k:"christian", x:876, y:4934, to:["rb-alt2"], al:[
    ["Jonathan McReynolds","Life Music","2012","Gospel / R&B"],
    ["Maverick City Music","Old Church Basement","2021","Contemporary Gospel / Worship"],
    ["Tasha Cobbs","Grace","2013","Gospel / Worship"],
    ["Israel & New Breed","Live from Another Level","2004","Gospel / Worship"]]},
  {id:"rb-g8", r:"soul", n:"Gospel soloists", k:"christian", x:0, y:4856, to:["rb-90s2"], al:[
    ["Donnie McClurkin","Live in London and More","1999","Gospel"],
    ["Smokie Norful","I Need You","2004","Gospel / R&B"],
    ["Marvin Sapp","Thirsty","2007","Gospel / R&B"],
    ["Vickie Winans","Bringing It All Together","1999","Gospel"]]},
  {id:"rb-g9", r:"soul", n:"Gospel meets R&B", k:"christian", x:274, y:5125, to:["rb-90s3"], al:[
    ["Kirk Franklin","Hero","2005","Gospel / R&B"],
    ["Israel Houghton","New Season","1997","Worship"],
    ["Israel & New Breed","Coritos, Vol. 1","2025","Gospel / Worship / Latin"]]},
  {id:"hh-in", r:"hiphop", n:"Hip-hop", k:"entry", x:1533, y:4322, to:["rb-neo"], al:[
    ["MF DOOM","Mm..Food","2004","Abstract Hip Hop"],
    ["Kanye West","The College Dropout","2004","Hip Hop"],
    ["OutKast","Speakerboxxx/The Love Below","2003","Southern Hip Hop"],
    ["Kendrick Lamar","good kid, m.A.A.d city","2012","Hip Hop"]]},
  {id:"hh-core", r:"hiphop", n:"Hip-hop core", k:"core", x:1400, y:4230, to:["hh-in"], al:[
    ["A Tribe Called Quest","The Low End Theory","1991","Hip Hop"],
    ["Nas","Illmatic","1994","Hip Hop"],
    ["Wu-Tang Clan","Enter the Wu-Tang (36 Chambers)","1993","Hip Hop"],
    ["OutKast","Aquemini","1998","Hip Hop"]]},
  {id:"hh-abs", r:"hiphop", n:"Abstract hip-hop core", k:"core", x:1663, y:4233, to:["hh-in"], al:[
    ["Madvillain","Madvillainy","2004","Abstract Hip Hop"],
    ["J Dilla","Donuts","2006","Instrumental Hip Hop"],
    ["Earl Sweatshirt","Some Rap Songs","2018","Experimental Hip-Hop"],
    ["Death Grips","The Money Store","2012","Industrial Hip Hop"]]},
  {id:"hh-kanye", r:"hiphop", n:"Soul-sample rap", x:1626, y:4450, to:["hh-in"], al:[
    ["Kanye West","Late Registration","2005","Hip Hop"],
    ["Kanye West","Graduation","2007","Hip Hop"],
    ["Kanye West","My Beautiful Dark Twisted Fantasy","2010","Hip Hop"],
    ["Kanye West","808s & Heartbreak","2008","Electropop"]]},
  {id:"hh-kdot", r:"hiphop", n:"Conscious rap now", x:1442, y:4450, to:["hh-in"], al:[
    ["Kendrick Lamar","To Pimp a Butterfly","2015","Hip Hop"],
    ["Kendrick Lamar","DAMN.","2017","Hip Hop"],
    ["J. Cole","2014 Forest Hills Drive","2014","Hip-Hop"]]},
  {id:"hh-native", r:"hiphop", n:"Jazz rap", x:1335, y:4364, to:["hh-core"], al:[
    ["A Tribe Called Quest","Midnight Marauders","1993","Hip Hop"],
    ["De La Soul","3 Feet High and Rising","1989","Hip Hop"],
    ["The Pharcyde","Bizarre Ride II the Pharcyde","1992","Jazz Rap"],
    ["De La Soul","De La Soul Is Dead","1991","Hip Hop"]]},
  {id:"hh-ny", r:"hiphop", n:"New York nineties", x:1246, y:4272, to:["hh-core"], al:[
    ["The Notorious B.I.G.","Ready to Die","1994","Hip Hop"],
    ["Jay-Z","Reasonable Doubt","1996","Hip Hop"],
    ["Mobb Deep","The Infamous","1995","Gangsta Rap"],
    ["The Notorious B.I.G.","Life After Death","1997","Hip Hop"]]},
  {id:"hh-old", r:"hiphop", n:"Old school", x:1322, y:4098, to:["hh-core"], al:[
    ["Run-D.M.C.","Raising Hell","1986","Hip Hop"],
    ["Eric B. & Rakim","Paid in Full","1987","Hip Hop"],
    ["Run-D.M.C.","Run-D.M.C.","1984","East Coast Hip Hop"],
    ["Boogie Down Productions","Criminal Minded","1987","Hip Hop"]]},
  {id:"hh-south", r:"hiphop", n:"Southern rap core", k:"core", x:1492, y:4109, to:["hh-core"], al:[
    ["OutKast","Stankonia","2000","Hip Hop"],
    ["Missy Elliott","Supa Dupa Fly","1997","Hip Hop"],
    ["Lil Wayne","Tha Carter II","2005","Southern Hip Hop"],
    ["Juvenile","400 Degreez","1998","Dirty South"]]},
  {id:"hh-wu", r:"hiphop", n:"Wu-Tang solo", x:1135, y:4377, to:["hh-ny"], al:[
    ["Genius/GZA","Liquid Swords","1995","Hardcore Hip Hop"],
    ["Ghostface Killah","Supreme Clientele","2000","Hardcore Hip Hop"],
    ["Raekwon","Only Built 4 Cuban Linx...","1995","Hip Hop"]]},
  {id:"hh-pe", r:"hiphop", n:"Loud and political", x:1174, y:4104, to:["hh-old"], al:[
    ["Public Enemy","It Takes a Nation of Millions to Hold Us Back","1988","Hip Hop"],
    ["N.W.A","Straight Outta Compton","1988","Hip Hop"],
    ["Public Enemy","Fear of a Black Planet","1990","Hip Hop"],
    ["Ice Cube","AmeriKKKa's Most Wanted","1990","Hip Hop"]]},
  {id:"hh-beastie", r:"hiphop", n:"Party rap", x:1317, y:3950, to:["hh-old"], al:[
    ["Beastie Boys","Licensed to Ill","1986","Hip Hop"],
    ["Beastie Boys","Paul's Boutique","1989","Hip Hop"],
    ["Beastie Boys","Check Your Head","1992","East Coast Hip Hop"],
    ["LL Cool J","Mama Said Knock You Out","1990","Hip Hop"]]},
  {id:"hh-bounce", r:"hiphop", n:"New party rap", x:1221, y:3838, to:["hh-beastie"], al:[
    ["Joey Valence & Brae","Punk Tactics","","Hip-Hop"],
    ["Denzel Curry","II","","Hardcore hip hop / Boom bap"],
    ["Kevin Abstract","ARIZONA baby","2019","Alternative Hip-Hop / R&B"]]},
  {id:"hh-west", r:"hiphop", n:"West Coast", x:1034, y:4155, to:["hh-pe"], al:[
    ["Dr. Dre","The Chronic","1992","Hip Hop"],
    ["Snoop Doggy Dogg","Doggystyle","1993","G-Funk"],
    ["2Pac","All Eyez on Me","1996","West Coast Hip Hop"]]},
  {id:"hh-em", r:"hiphop", n:"2000s shock rap", x:1018, y:4007, to:["hh-west"], al:[
    ["Eminem","The Eminem Show","2002","Hip-Hop"],
    ["Eminem","The Marshall Mathers LP","2000","Hip Hop"],
    ["Eminem","The Slim Shady LP","1999","Hardcore Hip Hop"],
    ["50 Cent","Get Rich or Die Tryin'","2003","Gangsta Rap"]]},
  {id:"hh-jay", r:"hiphop", n:"Blueprint era", x:1775, y:4419, to:["hh-kanye"], al:[
    ["Jay-Z","The Blueprint","2001","Hip Hop"],
    ["Jay-Z","The Black Album","2003","Hip Hop"],
    ["Kanye West","Yeezus","2013","Industrial Hip Hop"]]},
  {id:"hh-border", r:"hiphop", n:"Genre-blurring rap", x:1718, y:4571, to:["hh-kanye"], al:[
    ["Tyler, The Creator","Igor","2019","Neo-Soul"],
    ["Fugees","The Score","1996","Hip Hop"],
    ["Kid Cudi","Man on the Moon: The End of Day","2009","Pop Rap"],
    ["M.I.A.","Arular","2005","Experimental Hip Hop"]]},
  {id:"hh-trap", r:"hiphop", n:"Trap", x:1567, y:3978, to:["hh-south"], al:[
    ["Travis Scott","ASTROWORLD","2018","Hip-Hop"],
    ["Metro Boomin","HEROES & VILLAINS","2022","Hip-Hop"],
    ["Travis Scott","Birds In The Trap Sing McKnight","2016","Hip-Hop"],
    ["Lil Wayne","Tha Carter III","2008","Hip Hop"]]},
  {id:"hh-drake", r:"hiphop", n:"Melodic rap", x:1504, y:3844, to:["hh-trap"], al:[
    ["Drake","Take Care","2011","Hip Hop"],
    ["Drake","If You're Reading This It's Too Late","2015","Trap"],
    ["Drake","Views","2016","Hip-Hop"],
    ["Drake","Scorpion","2018","Hip-Hop"]]},
  {id:"hh-emo", r:"hiphop", n:"Emo rap", x:1437, y:3715, to:["hh-drake","em-mcr"], al:[
    ["Lil Peep","HELLBOY","2016","Emo Rap / Hip-Hop"],
    ["Juice WRLD","Goodbye & Good Riddance","2018","Hip-Hop"],
    ["XXXTENTACION","?","2018","Hip-Hop"]]},
  {id:"hh-rage", r:"hiphop", n:"Rage", x:1685, y:3887, to:["hh-trap","po-hyper2"], al:[
    ["Lil Uzi Vert","Luv Is Rage 2","2017","Hip-Hop"],
    ["Lucy Bedroque","C","","Rage rap / Digicore"]]},
  {id:"hh-abs2", r:"hiphop", n:"New abstract rap", x:1737, y:4102, to:["hh-abs"], al:[
    ["Earl Sweatshirt","Live Laugh Love","2025","Alternative Hip-Hop"],
    ["MIKE","Burning Desire","2023","Experimental Hip-Hop"],
    ["Armand Hammer","Мегсу","2025","Experimental Hip-Hop"],
    ["Open Mike Eagle","DOOMED!","","art rap"]]},
  {id:"hh-exp", r:"hiphop", n:"Experimental hip-hop", x:1814, y:4253, to:["hh-abs"], al:[
    ["JPEGMAFIA","Veteran","2018","Experimental Hip-Hop"],
    ["JPEGMAFIA & Danny Brown","SCARING THE HOES","2023","Experimental Hip-Hop"],
    ["Danny Brown","Atrocity Exhibition","2016","Experimental Hip Hop"],
    ["Injury Reserve","By the Time I Get to Phoenix","2021","Experimental Hip-Hop"]]},
  {id:"hh-chr1", r:"hiphop", n:"Christian hip-hop", k:"christian", x:1329, y:4554, to:["hh-kdot"], al:[
    ["Lecrae","Anomaly","2014","Christian Hip-Hop"],
    ["Lecrae","Gravity","2012","Christian Hip-Hop"],
    ["Andy Mineo","Heroes for Sale","2013","Christian Hip-Hop"],
    ["NF","The Search","2019","Hip-Hop / Christian Rap"]]},
  {id:"hh-chr2", r:"hiphop", n:"Christian lyricists", k:"christian", x:1868, y:4032, to:["hh-abs2"], al:[
    ["Propaganda","Excellent","2012","Christian Hip-Hop / Spoken Word"],
    ["Trip Lee","The Good Life","2012","Christian Hip-Hop"],
    ["KB","His Glory Alone","2011","Christian Hip-Hop"],
    ["The Cross Movement","Human Emergency","2000","Christian Hip-Hop"]]},
  {id:"hh-chr3", r:"hiphop", n:"Christian party rap", k:"christian", x:1550, y:4584, to:["hh-kanye"], al:[
    ["Kanye West","Jesus Is King","2019","Gospel / Hip-Hop"],
    ["TobyMac","Momentum","2006","Contemporary Christian / Hip-Hop"],
    ["Family Force 5","Business Up Front/Party in the Back","2006","Christian Crunk / Rock"],
    ["Flame","Our World Redeemed","2010","Christian Hip-Hop"]]},
  {id:"ja-in", r:"jazz", n:"Jazz", k:"entry", x:2355, y:3767, to:["in-chamber"], al:[
    ["Vince Guaraldi Trio","A Charlie Brown Christmas [2012 Remastered & Expanded Edition]","","jazz / soundtrack"],
    ["Laufey","Everything I Know About Love","2021","Jazz Pop / Bedroom Pop"],
    ["Chet Baker","Chet Baker Sings","1954","Jazz / Vocal Jazz"],
    ["Bill Evans Trio","Waltz for Debby","1961","Jazz / Piano Trio"]]},
  {id:"ja-core", r:"jazz", n:"Jazz core", k:"core", x:2200, y:3751, to:["ja-in"], al:[
    ["Miles Davis","Kind of Blue","1959","Jazz"],
    ["Dave Brubeck Quartet","Time Out","1959","Cool Jazz"],
    ["Charles Mingus","Mingus Ah Um","1959","Post-Bop"],
    ["John Coltrane","A Love Supreme","1965","Jazz"]]},
  {id:"ja-vocal", r:"jazz", n:"Vocal jazz core", k:"core", x:2401, y:3914, to:["ja-in"], al:[
    ["Ella Fitzgerald & Louis Armstrong","Ella and Louis","1956","Vocal Jazz"],
    ["Frank Sinatra","In the Wee Small Hours","1955","Vocal Jazz"],
    ["Nina Simone","Wild Is the Wind","1966","Jazz"],
    ["Billie Holiday","Lady in Satin","1958","Vocal Jazz"]]},
  {id:"ja-score", r:"jazz", n:"Solo jazz piano", x:2506, y:3738, to:["ja-in"], al:[
    ["Lionel Lile","Lionel Lile At The Brittany","","Jazz piano / Vinyl"],
    ["Keith Jarrett","The Köln Concert","1975","Jazz"],
    ["Thelonious Monk","Solo Monk","1965","Jazz"]]},
  {id:"ja-vocal2", r:"jazz", n:"Vocal jazz, then and now", x:2311, y:4034, to:["ja-vocal"], al:[
    ["Norah Jones","Come Away With Me","2002","Jazz/Pop"],
    ["Cécile McLorin Salvant","With Every Breath I Take","","vocal jazz"],
    ["Sarah Vaughan","Sarah Vaughan","","jazz / vocal jazz"],
    ["Perry Como","And I Love You So","1973","Traditional Pop / Easy Listening"]]},
  {id:"ja-lounge", r:"jazz", n:"Lounge and curiosities", x:2178, y:4100, to:["ja-vocal2","ea-city2"], al:[
    ["Haruomi Hosono","Pacific","","easy listening / lounge"],
    ["Moondog","H'art Songs","","lounge / Baroque pop"],
    ["Haruomi Hosono","Yours Sincerely","","Ambient pop / Folktronica"]]},
  {id:"ja-bop", r:"jazz", n:"Bop and beyond", x:2092, y:3646, to:["ja-core"], al:[
    ["John Coltrane","Giant Steps","1960","Jazz"],
    ["Thelonious Monk","Brilliant Corners","1957","Hard Bop"],
    ["Chick Corea","Now He Sings, Now He Sobs","","jazz / piano"],
    ["Ornette Coleman","The Shape of Jazz to Come","1959","Avant-Garde Jazz"]]},
  {id:"ja-spirit", r:"jazz", n:"Spiritual jazz", x:2016, y:3521, to:["ja-bop"], al:[
    ["Alice Coltrane Featuring Pharoah Sanders","Journey in Satchidananda","1971","Spiritual Jazz"],
    ["Mingus","The Black Saint and the Sinner Lady","1963","Avant-Garde Jazz"],
    ["Pharoah Sanders","Karma","1969","Spiritual Jazz"],
    ["Kamasi Washington","The Epic","2015","Spiritual Jazz"]]},
  {id:"ja-fusion", r:"jazz", n:"Fusion core", k:"core", x:2091, y:3854, to:["ja-core","rb-funk"], al:[
    ["Herbie Hancock","Head Hunters","1973","Jazz-Funk"],
    ["Miles Davis","In a Silent Way","1969","Jazz Fusion"],
    ["Weather Report","Heavy Weather","1977","Jazz Fusion"],
    ["Miles Davis","Bitches Brew","1970","Jazz Fusion"]]},
  {id:"ja-fusion2", r:"jazz", n:"New fusion", x:1951, y:3897, to:["ja-fusion","hh-abs2"], al:[
    ["DOMi & JD BECK","NOT TiGHT","2022","Jazz / Fusion"],
    ["DOMi & JD Beck","YOU ASKED!","","Jazz fusion"],
    ["DOMi & JD Beck","WHO ASKED?","","Jazz fusion"],
    ["Thundercat","Drunk","2017","Jazz Fusion / Funk"]]},
  {id:"bl-in", r:"jazz", n:"Blues", k:"entry", x:2369, y:3617, to:["ja-in"], al:[
    ["Hozier","Hozier","2014","Folk/Rock"],
    ["John Mayer","Continuum","2006","Pop Rock"]]},
  {id:"bl-core", r:"jazz", n:"Blues core", k:"core", x:2434, y:3485, to:["bl-in"], al:[
    ["B.B. King","Live at the Regal","1965","Electric Blues"],
    ["Muddy Waters","The Anthology","2001","Blues"],
    ["Howlin' Wolf","Moanin' in the Moonlight","","Chicago Blues"],
    ["Robert Johnson","King of the Delta Blues Singers","","Delta Blues"]]},
  {id:"ja-chr", r:"jazz", n:"Spirituals and a cappella", k:"christian", x:2544, y:3962, to:["ja-vocal"], al:[
    ["Take 6","Take 6","1988","Gospel / A Cappella / Jazz"],
    ["The Fisk Jubilee Singers","In Bright Mansions","2003","Gospel / Spirituals"]]},
  {id:"bl-chr", r:"jazz", n:"Gospel blues", k:"christian", x:2309, y:3404, to:["bl-core"], al:[
    ["The Blind Boys of Alabama","Spirit of the Century","2001","Gospel"],
    ["Blind Willie Johnson","The Complete Blind Willie Johnson","1993","Gospel Blues"]]},
  {id:"el-in", r:"electronic", n:"Electronic", k:"entry", x:2514, y:4677, to:["in-indtron"], al:[
    ["Daft Punk","Random Access Memories","2013","Electro-Disco"],
    ["Air","Moon Safari","1998","French Electronica"],
    ["Odesza","In Return","2014","Chillwave Bass"],
    ["Everything But the Girl","Amplified Heart","1994","Sophisti-Pop / Folk Pop"]]},
  {id:"el-core", r:"electronic", n:"Electronic core", k:"core", x:2440, y:4891, to:["el-in"], al:[
    ["Daft Punk","Discovery","2001","House"],
    ["Kraftwerk","Computer World","1981","Electro-Pop"],
    ["Boards of Canada","Music Has the Right to Children","1998","Ambient IDM"],
    ["Burial","Untrue","2007","Future Garage"]]},
  {id:"el-trip", r:"electronic", n:"Trip-hop core", k:"core", x:2506, y:4517, to:["el-in"], al:[
    ["Portishead","Dummy","1994","Trip Hop"],
    ["Massive Attack","Mezzanine","1998","Trip Hop"],
    ["Massive Attack","Blue Lines","1991","Trip Hop"],
    ["DJ Shadow","Endtroducing.....","1996","Instrumental Hip Hop"]]},
  {id:"el-big", r:"electronic", n:"Festival EDM", x:2530, y:4802, to:["el-in"], al:[
    ["Avicii","True","2013","Electronic"],
    ["deadmau5","Random Album Title","2008","Electro House"],
    ["Kygo","Cloud Nine","2016","Tropical House"],
    ["Hardwell","United We Are","2015","Big Room House"]]},
  {id:"el-house", r:"electronic", n:"House core", k:"core", x:2271, y:4744, to:["el-core"], al:[
    ["Daft Punk","Homework","1997","French House"],
    ["Frankie Knuckles","Beyond the Mix","1991","Chicago House"],
    ["Mr. Fingers","Introduction","1992","Deep House"],
    ["Basement Jaxx","Remedy","1999","UK House"]]},
  {id:"el-garage", r:"electronic", n:"UK garage core", k:"core", x:2310, y:4981, to:["el-core"], al:[
    ["Everything But the Girl","Walking Wounded","","electronic / Drum and bass"],
    ["MJ Cole","Sincere","2000","UK Garage"],
    ["Todd Edwards","Prima Edizione","1999","Speed Garage"],
    ["DJ Zinc","Faster","1999","Breakbeat Garage"]]},
  {id:"el-ambient", r:"electronic", n:"Ambient core", k:"core", x:2429, y:5057, to:["el-core"], al:[
    ["Brian Eno","Ambient 1: Music for Airports","1978","Ambient"],
    ["The Orb","The Orb's Adventures Beyond the Ultraworld","1991","Ambient House"],
    ["Global Communication","76:14","1994","Ambient Techno"],
    ["William Basinski","The Disintegration Loops","2002","Ambient Minimalism"]]},
  {id:"el-techno", r:"electronic", n:"Techno core", k:"core", x:2643, y:4858, to:["el-core"], al:[
    ["Kevin Saunderson","E-Dancer","1997","Techno Soul"],
    ["Carl Craig","More Songs About Food and Revolutionary Art","1997","Detroit Futurism"],
    ["Cybotron","Enter","1983","Electro-Funk"],
    ["Jeff Mills","Waveform Transmission Vol. 1","1992","Detroit Techno"]]},
  {id:"el-idm", r:"electronic", n:"IDM core", k:"core", x:2632, y:4728, to:["el-core"], al:[
    ["Aphex Twin","Selected Ambient Works 85–92","1992","Ambient Techno"],
    ["Squarepusher","Hard Normal Daddy","1997","Drill 'n' Bass"],
    ["The Black Dog","Bytes","1993","Intelligent Techno"],
    ["Autechre","Tri Repetae","1995","Braindance"]]},
  {id:"el-down", r:"electronic", n:"Downtempo", x:2573, y:4383, to:["el-trip"], al:[
    ["Bonobo","Black Sands","2010","Downtempo"],
    ["Zero 7","Simple Things","2001","Chillout"],
    ["Röyksopp","Melody A.M.","2001","Nordic Electronica"],
    ["Kruder & Dorfmeister","The K&D Sessions","1998","Downbeat"]]},
  {id:"el-down2", r:"electronic", n:"Organic electronica", x:2505, y:4248, to:["el-down"], al:[
    ["Tycho","Dive","2011","Ambient Pop"],
    ["Bonobo","Migration","2017","Organic Electronica"],
    ["Emancipator","Soon It Will Be Cold Enough","2006","Organic Downtempo"],
    ["Com Truise","In Decay","2012","Synthwave"]]},
  {id:"el-chill", r:"electronic", n:"Chillwave and synthwave", x:2647, y:4214, to:["el-down2"], al:[
    ["Washed Out","Within and Without","2011","Chillwave"],
    ["Chromatics","Kill for Love","2012","Dreamwave"],
    ["Kavinsky","OutRun","2013","Outrun"],
    ["Perturbator","Dangerous Days","2014","Darksynth"]]},
  {id:"el-plunder", r:"electronic", n:"Sampledelia", x:2425, y:4384, to:["el-trip","hh-abs"], al:[
    ["The Avalanches","Since I Left You","2000","Plunderphonics"],
    ["The Avalanches","No Bad Memories","","electronic"],
    ["Coldcut","Journeys by DJ: Coldcut","1990","Cut-Up"]]},
  {id:"el-french", r:"electronic", n:"French touch", x:2266, y:4588, to:["el-house"], al:[
    ["Stardust","Music Sounds Better with You","1998","Filter House"],
    ["Cassius","1999","1999","French Touch"],
    ["Vitalic","OK Cowboy","2005","French Electro"]]},
  {id:"el-indie", r:"electronic", n:"Indie dance", x:2258, y:4433, to:["el-french","in-garage"], al:[
    ["LCD Soundsystem","Sound of Silver","2007","Dance-Punk"],
    ["The Rapture","Echoes","2003","Indie Dance"],
    ["Charli xcx","Music, Fashion, Film","","indietronica / indie rock"]]},
  {id:"el-deep", r:"electronic", n:"Deep house", x:2149, y:4637, to:["el-house"], al:[
    ["Kerri Chandler","Trionisphere","1993","Deep Tech"],
    ["Masters at Work","The Album","1993","Garage House"],
    ["Moodymann","Silentintroduction","1997","Detroit Deep House"],
    ["Theo Parrish","First Floor","1998","Deep Funk House"]]},
  {id:"el-acid", r:"electronic", n:"Acid and Italo house", x:2127, y:4776, to:["el-house"], al:[
    ["Black Box","Dreamland","1990","Italo House"],
    ["Todd Terry","To the Batmobile Let's Go","1988","Freestyle House"],
    ["DJ Pierre","Acid Trax","1987","Acid House"],
    ["Green Velvet","Whatever","1999","Tech House"]]},
  {id:"el-disco", r:"electronic", n:"Electronic disco core", k:"core", x:2245, y:4872, to:["el-house","rb-disco"], al:[
    ["Giorgio Moroder","From Here to Eternity","1977","Electronic Disco"],
    ["Patrick Cowley","Menergy","1981","Hi-NRG"],
    ["Kano","New York Cake","1981","Italo Disco"],
    ["Giorgio Moroder","E=MC²","1979","Space Disco"]]},
  {id:"el-minimal", r:"electronic", n:"Micro and minimal house", x:2117, y:4483, to:["el-deep"], al:[
    ["DJ Koze","Knock Knock","2018","Leftfield House"],
    ["Metro Area","Metro Area","2002","Nu-Disco"],
    ["Akufen","My Way","2002","Microhouse"],
    ["Ricardo Villalobos","Alcachofa","2003","Minimal House"]]},
  {id:"el-melodic", r:"electronic", n:"Melodic house", x:2124, y:4334, to:["el-minimal"], al:[
    ["Bicep","Isles","2021","Breakbeat House"],
    ["Nicolas Jaar","Space Is Only Noise","2011","Leftfield Electronica"],
    ["Tale Of Us","Endless","2017","Melodic Techno/House"],
    ["Tchami","Year Zero","2017","Future House"]]},
  {id:"el-afro", r:"electronic", n:"Afro house and gqom", x:2009, y:4585, to:["el-deep","af-ama2"], al:[
    ["Black Coffee","Pieces of Me","2015","Afro House"],
    ["Osunlade","Pyrography","2011","Yoruba House"],
    ["Culoe De Song","Y.O.U.D.","2013","Afro-Tech"],
    ["DJ Lag","Meeting With The King","2022","Gqom"]]},
  {id:"el-foot", r:"electronic", n:"Footwork and ghetto house", x:1983, y:4751, to:["el-acid"], al:[
    ["DJ Rashad","Double Cup","2013","Footwork"],
    ["RP Boo","Legacy","2013","Juke"],
    ["DJ Deeon","2 B Free","1995","Ghetto House"],
    ["DJ Assault","Belle Isle Tech","2000","Ghettotech"]]},
  {id:"el-ghetto", r:"electronic", n:"Ghettotech", x:1839, y:4755, to:["el-foot"], al:[
    ["DJ Funk","Booty Anthems","1999","Booty House"],
    ["DJ Godfather","Ghetto Tech Detroit","2002","Detroit Ghettotech"]]},
  {id:"el-bass", r:"electronic", n:"Bass drops", x:2392, y:4647, to:["el-big"], al:[
    ["Skrillex","Scary Monsters and Nice Sprites","2010","Brostep"],
    ["TNGHT","TNGHT","2012","Festival Trap"],
    ["Dillon Francis","Money Sucks, Friends Rule","2014","Moombahton"],
    ["RL Grime","VOID","2014","Trap EDM"]]},
  {id:"el-future", r:"electronic", n:"Future bass and glitch hop", x:2393, y:4773, to:["el-big"], al:[
    ["Flume","Skin","2016","Future Bass"],
    ["Pretty Lights","Taking Up Your Precious Time","2006","Glitch Hop"],
    ["The Glitch Mob","Drink the Sea","2010","Cinematic Bass"]]},
  {id:"el-wonky", r:"electronic", n:"Wonky and phonk", x:2373, y:4510, to:["el-bass","hh-exp"], al:[
    ["Rustie","Glass Swords","2011","Wonky"],
    ["Hudson Mohawke","Butter","2009","Wonky Hip-Hop"],
    ["Kordhell","A Million Ways to Murder","2023","Drift Phonk"]]},
  {id:"el-garage2", r:"electronic", n:"Grime and UK bass", x:2157, y:4964, to:["el-garage"], al:[
    ["Overmono","Good Lies","2023","UK Bass"],
    ["Wiley","Treddin' on Thin Ice","2004","Grime"],
    ["Roska","Rinse Presents: Roska","2010","UK Funky"],
    ["T2","Heartbroken","2007","Bassline"]]},
  {id:"el-dnb", r:"electronic", n:"Drum and bass core", k:"core", x:2184, y:5088, to:["el-garage"], al:[
    ["Roni Size / Reprazent","New Forms","1997","Drum & Bass"],
    ["Goldie","Timeless","1995","Jungle"],
    ["LTJ Bukem","Logical Progression","1996","Intelligent Drum & Bass"],
    ["Calibre","Second Sun","2005","Liquid Funk"]]},
  {id:"el-dnb2", r:"electronic", n:"Dancefloor drum and bass", x:2042, y:5123, to:["el-dnb"], al:[
    ["Pendulum","Hold Your Colour","2005","Drum & Bass Rock"],
    ["Chase & Status","More Than Alot","2008","Dancefloor Drum & Bass"],
    ["Nero","Welcome Reality","2011","Drumstep"],
    ["Noisia","Split the Atom","2010","Neurofunk"]]},
  {id:"el-dnb3", r:"electronic", n:"Techstep and ragga jungle", x:2130, y:5234, to:["el-dnb"], al:[
    ["Ed Rush & Optical","Wormhole","1998","Techstep"],
    ["Shy FX","Diary of a Digital Soundboy","2005","Ragga Jungle"],
    ["DJ Zinc","Beats by Design","1999","Jump-Up"],
    ["Concord Dawn","Concord Dawn","2000","Darkstep"]]},
  {id:"el-dub", r:"electronic", n:"Dubstep core", k:"core", x:2017, y:4926, to:["el-garage2"], al:[
    ["Burial","Burial","2006","Dark Garage"],
    ["Skream","Skream!","2006","Classic Dubstep"],
    ["Benga","Diary of an Afro Warrior","2008","FWD Dubstep"],
    ["Digital Mystikz","Return II Space","2010","Deep Dubstep"]]},
  {id:"el-dub2", r:"electronic", n:"After dubstep", x:1878, y:4967, to:["el-dub"], al:[
    ["Mount Kimbie","Crooks & Lovers","2010","Post-Dubstep"],
    ["Skee Mask","Compro","2018","Breakbeat Techno"],
    ["Djrum","Portrait with Firewood","2018","Breakbeat"],
    ["Horsepower Productions","In Fine Style","2002","Dubstep"]]},
  {id:"el-decon", r:"electronic", n:"Deconstructed club", x:1879, y:5114, to:["el-dub2","po-hyper"], al:[
    ["Arca","Xen","2014","Deconstructed Club"],
    ["Objekt","Cocoon Crush","2018","Experimental Bass"],
    ["Lotic","Power","2018","Industrial Club"]]},
  {id:"el-rave", r:"electronic", n:"Bleep and rave", x:2555, y:4990, to:["el-techno"], al:[
    ["Underworld","Dubnobasswithmyheadman","1994","Progressive House"],
    ["LFO","Frequencies","1991","Bleep Techno"],
    ["808 State","808:90","1989","Acid Techno"],
    ["Speedy J","G-Spot","1993","Rotterdam Techno"]]},
  {id:"el-minte", r:"electronic", n:"Minimal and industrial techno", x:2793, y:4879, to:["el-techno"], al:[
    ["Robert Hood","Minimal Nation","1994","Minimal Techno"],
    ["Basic Channel","BCD","1995","Dub Techno"],
    ["Surgeon","Force + Form","1999","Industrial Techno"],
    ["Porter Ricks","Biokinetics","1996","Techno Dub"]]},
  {id:"el-electro", r:"electronic", n:"Electro", x:2757, y:4757, to:["el-techno"], al:[
    ["Drexciya","The Quest","1997","Electro"],
    ["Drexciya","Neptune's Lair","1999","Aquatic Electro"],
    ["Aux 88","Xeo-Genetic","1996","Electro Bass"],
    ["Anthony Rother","Simulationszeitalter","2000","Electro-Techno"]]},
  {id:"el-dubt", r:"electronic", n:"Dub techno", x:2942, y:4877, to:["el-minte","ca-dub2"], al:[
    ["Rhythm & Sound","See Mi Yah","2005","Dubtronica"],
    ["Pole","1","1998","Minimal Dub"],
    ["Disrupt","Foundation Bit","2007","Digital Dancehall"]]},
  {id:"el-prog", r:"electronic", n:"Progressive electronic", x:2641, y:5113, to:["el-rave"], al:[
    ["Orbital","In Sides","1996","Progressive Electronic"],
    ["Leftfield","Leftism","1995","Progressive Breaks"],
    ["Fluke","Risotto","1997","Techno House"]]},
  {id:"el-bigbeat", r:"electronic", n:"Big beat", x:2744, y:5230, to:["el-prog"], al:[
    ["The Chemical Brothers","Exit Planet Dust","1995","Big Beat"],
    ["Moby","Play","1999","Electronica"],
    ["The Prodigy","Music for the Jilted Generation","1994","Breakbeat Hardcore"],
    ["Luke Vibert","Big Soup","1997","Acid Breaks"]]},
  {id:"el-trance", r:"electronic", n:"Trance core", k:"core", x:2682, y:4977, to:["el-prog","el-big"], al:[
    ["Robert Miles","Dreamland","1996","Dream Trance"],
    ["Paul van Dyk","Seven Ways","1996","Progressive Trance"],
    ["Sven Väth","Accident in Paradise","1992","Trance"],
    ["Armin van Buuren","A State of Trance 2004","2004","Uplifting Trance"]]},
  {id:"el-trance2", r:"electronic", n:"Euphoric trance", x:2768, y:5099, to:["el-trance"], al:[
    ["Tiesto","In My Memory","2001","Vocal Trance"],
    ["Above & Beyond","Group Therapy","2011","Anjunabeats Trance"],
    ["Gouryella","Gouryella","2002","Epic Trance"],
    ["Cosmic Gate","Earth Mover","2006","Hard Trance"]]},
  {id:"el-euro", r:"electronic", n:"Eurodance", x:2845, y:4999, to:["el-trance"], al:[
    ["Sash!","It's My Life","1997","Euro-Trance"],
    ["Scooter","…and the Beat Goes On!","1995","Eurodance"],
    ["Scooter","Age of Love","1997","Hard Dance"]]},
  {id:"el-hardst", r:"electronic", n:"Hardstyle", x:2961, y:5097, to:["el-euro"], al:[
    ["Headhunterz","The Sacrifice","2007","Euphoric Hardstyle"],
    ["DJ Isaac","Bad Dreams","2004","Hardstyle"]]},
  {id:"el-idm2", r:"electronic", n:"Braindance", x:2741, y:4624, to:["el-idm"], al:[
    ["μ-Ziq","Lunatic Harness","1997","Intelligent Breaks"],
    ["B12","Electro-Soma","1993","Artificial Intelligence"],
    ["Actress","R.I.P.","2012","Deconstructed Techno"]]},
  {id:"el-glitch", r:"electronic", n:"Glitch", x:2622, y:4581, to:["el-idm"], al:[
    ["Jan Jelinek","Loop-Finding-Jazz-Records","2001","Microsound"],
    ["Fennesz","Endless Summer","2001","Glitch Ambient"],
    ["Oval","94diskont.","1995","Glitch"],
    ["⣎⡇ꉺლ༽இ•̛)ྀ◞ ༎ຶ ༽ৣৢ؞ৢ؞ؖ ꉺლ","ʅ͡͡͡͡͡͡͡͡͡͡͡(̸̢̛̼̞̭͋ͅ)̸͚̰͛̔̾̀̿͒͂:̴͓̞̑̌̂̆̊͋̀:̸͎̟̯̂̓̌ ҉ ͡ ͞ ͞ ͞ ҉● ࿀ ● ࿀ ● ҉⃝ ⃝͢ ͞ ͘ ͞⃝̕ ͢ ̛ ⃝ ̸ ̡ ͢⃝̧ ͡ ͡ ̀ ̧ ̢⃝͜ ҉ ͞ ͞ ⃝͞ ͘ ͞ ͡⃝ ⃝҉҈҉҈҉҈҉҈҉҈҉ :̶̢͙͙͕̠̩͆(̷̮͍͚̫͚͂̍)̵̳̗̊( ̟̞̝̜̙̘̗̖҉̵̴̨̧̢̡̼̻̺̹̳̲̱̰̯̮̭̬̫̪̩̦̥̤̣̠҈͈͇͉͍͎͓͔͕͖͙͚͜͢͢͢͢͢͢͢͢͢͢͢͢͢͢ͅ l̡̡̡ ̡͌ Ɵʅ͡͡͡͡͡͡͡͡͡͡͡(̸","","IDM / Microhouse"]]},
  {id:"el-breakc", r:"electronic", n:"Breakcore and digital hardcore", x:2774, y:4481, to:["el-idm2"], al:[
    ["Venetian Snares","Rossz Csillag Alatt Született","2005","Breakcore"],
    ["Atari Teenage Riot","Delete Yourself!","1995","Digital Hardcore"],
    ["Alec Empire","The Destroyer","1998","Cyberpunk"]]},
  {id:"el-gabber", r:"electronic", n:"Gabber and happy hardcore", x:2843, y:4355, to:["el-breakc"], al:[
    ["Paul Elstak","May the Forze Be with You","1995","Happy Hardcore"],
    ["Neophyte","Hardcore","1998","Gabber"],
    ["DJ Promo","Counter Attack","2000","Mainstream Hardcore"],
    ["Angerfist","Pissin' Razorbladez","2006","Hardcore"]]},
  {id:"el-gabber2", r:"electronic", n:"The hard end", x:2949, y:4457, to:["el-gabber"], al:[
    ["Angerfist","Mutilate","2014","Industrial Hardcore"],
    ["The Speed Freak","Shockwavez Vol. 2","1998","Speedcore"],
    ["The Outside Agency","Scenocide 202","2010","Crossbreed"],
    ["DJ Skinhead","Extreme Terror","1994","Terrorcore"]]},
  {id:"el-drone", r:"electronic", n:"Drone", x:2297, y:5143, to:["el-ambient"], al:[
    ["Stars of the Lid","The Tired Sounds of Stars of the Lid","2001","Drone Ambient"],
    ["Tim Hecker","Ravedeath, 1972","2011","Power Ambient"],
    ["Gas","Pop","2000","Ambient Dub"],
    ["Stars of the Lid","And Their Refinement of the Decline","2007","Drone"]]},
  {id:"el-memory", r:"electronic", n:"Hauntology and vaporwave", x:2403, y:5211, to:["el-ambient"], al:[
    ["Macintosh Plus","Floral Shoppe","2011","Vaporwave"],
    ["Oneohtrix Point Never","Replica","2011","Hypnagogic Electronic"],
    ["The Caretaker","An Empty Bliss Beyond This World","2011","Hauntology"],
    ["William Basinski","Melancholia","2003","Tape Ambient"]]},
  {id:"el-dark", r:"electronic", n:"Dark ambient", x:2267, y:5296, to:["el-drone"], al:[
    ["The Haxan Cloak","Excavation","2013","Dark Ambient"],
    ["Demdike Stare","Tryptych","2011","Hauntological Techno"],
    ["Salem","King Night","2010","Witch House"],
    ["Coil","Love's Secret Domain","1991","Industrial Ambient"]]},
  {id:"el-berlin", r:"electronic", n:"Berlin school", x:2527, y:5188, to:["el-ambient"], al:[
    ["Jean-Michel Jarre","Oxygène","1976","Space Electronic"],
    ["Tangerine Dream","Phaedra","1974","Berlin School"],
    ["Vangelis","Albedo 0.39","1976","Space Music"],
    ["Ashra","New Age of Earth","1976","Kosmische Elektronik"]]},
  {id:"el-kraft", r:"electronic", n:"Motorik machines", x:2463, y:5334, to:["el-berlin","eu-kraut"], al:[
    ["Kraftwerk","Trans-Europe Express","1977","Electronic"],
    ["Kraftwerk","Autobahn","1974","Proto-Techno"],
    ["Manuel Göttsching","E2-E4","1984","Balearic Beat"]]},
  {id:"el-psyb", r:"electronic", n:"Psybient", x:2602, y:5315, to:["el-berlin"], al:[
    ["Shpongle","Are You Shpongled?","1998","Psybient"],
    ["Ott","Skylon","2008","Psy Dub"],
    ["Younger Brother","A Flock of Bleeps","2003","Psychedelic Chillout"],
    ["Shpongle","Nothing Lasts… But Nothing Is Lost","2005","Progressive Psytrance"]]},
  {id:"el-psy", r:"electronic", n:"Psytrance", x:2694, y:5425, to:["el-psyb"], al:[
    ["Infected Mushroom","Classical Mushroom","2000","Psytrance"],
    ["Hallucinogen","Twisted","1995","Goa Trance"],
    ["Astrix","Artcore","2004","Full-On Psytrance"],
    ["Infected Mushroom","Vicious Delicious","2007","Psychedelic Rocktronica"]]},
  {id:"el-electro2", r:"electronic", n:"Electroclash and dark electro", x:2887, y:4684, to:["el-electro"], al:[
    ["The Knife","Silent Shout","2006","Dark Electro-Pop"],
    ["Miss Kittin & The Hacker","First Album","2001","Electroclash"],
    ["Legowelt","Disco Rout","2008","Hague Electro"],
    ["Dopplereffekt","Gesamtkunstwerk","1999","Electro-Industrial"]]},
  {id:"el-indust", r:"electronic", n:"Industrial core", k:"core", x:3032, y:4677, to:["el-electro2"], al:[
    ["Suicide","Suicide","1977","Minimal Synth"],
    ["Throbbing Gristle","20 Jazz Funk Greats","1979","Industrial"],
    ["DAF","Alles Ist Gut","1981","Proto-EBM"],
    ["Cabaret Voltaire","2x45","1982","Industrial Electronic"]]},
  {id:"el-ebm", r:"electronic", n:"EBM", x:3091, y:4812, to:["el-indust"], al:[
    ["Front 242","Front by Front","1988","EBM"],
    ["Nitzer Ebb","That Total Age","1987","Industrial Body Music"],
    ["Meat Beat Manifesto","Storm the Studio","1989","Industrial Dance"]]},
  {id:"el-batida", r:"electronic", n:"Kuduro, batida and moombahton", x:1884, y:4513, to:["el-afro"], al:[
    ["Major Lazer","Guns Don't Kill People… Lazers Do","2009","Dancehall Electronica"],
    ["Buraka Som Sistema","Black Diamond","2008","Kuduro"],
    ["DJ Marfox","Chapa Quente","2014","Batida"],
    ["DJ Sotofett","Drippin' for a Tripp","2015","Tribal House"]]},
  {id:"la-bossa", r:"latin", n:"Bossa nova", k:"entry", x:3388, y:3824, to:[], al:[
    ["Stan Getz & João Gilberto","Getz/Gilberto","1964","Bossa Nova"],
    ["Elis Regina & Antônio Carlos Jobim","Elis & Tom","1974","Bossa Nova"]]},
  {id:"la-brazil", r:"latin", n:"Brazilian core", k:"core", x:3263, y:3730, to:["la-bossa"], al:[
    ["Milton Nascimento & Lô Borges","Clube da Esquina","1972","MPB"],
    ["Jorge Ben","A Tábua de Esmeralda","1974","MPB"],
    ["Chico Buarque","Construção","1971","MPB"],
    ["Tim Maia","Racional (Vol 1)","1975","MPB"]]},
  {id:"la-bossa2", r:"latin", n:"Bossa nova, deeper", x:3528, y:3780, to:["la-bossa"], al:[
    ["Luiz Bonfá","Solo in Rio 1959","1959","Bossa Nova"],
    ["Baden Powell & Vinicius de Moraes","Os Afro-Sambas","1966","Bossa Nova"],
    ["Tamba Trio","Tamba Trio","1962","Bossa Nova"]]},
  {id:"la-samba", r:"latin", n:"Samba", x:3108, y:3770, to:["la-brazil"], al:[
    ["Cartola","Cartola","1976","Samba"],
    ["Novos Baianos","Acabou Chorare","1972","Samba"]]},
  {id:"la-samba2", r:"latin", n:"Samba, deeper", x:2972, y:3844, to:["la-samba"], al:[
    ["Beth Carvalho","De Pé No Chão","1978","Samba"],
    ["Elza Soares","A Mulher do Fim do Mundo","2015","Samba"],
    ["Dona Ivone Lara","Sorriso negro","1981","Samba"]]},
  {id:"la-trop", r:"latin", n:"Tropicália", x:3189, y:3601, to:["la-brazil","ro-psych3"], al:[
    ["Os Mutantes","Os Mutantes","1968","Tropicália"],
    ["Caetano Veloso","Caetano Veloso","1968","Tropicália"],
    ["Secos & Molhados","Secos & Molhados","1973","MPB"]]},
  {id:"la-trop2", r:"latin", n:"Tropicália, deeper", x:3164, y:3457, to:["la-trop"], al:[
    ["Tom Zé","Grande Liquidação (Deluxe Version)","1968","Tropicália"],
    ["Gilberto Gil","Gilberto Gil","1968","Tropicália"],
    ["Gal Costa","Gal Costa","1969","Tropicália"]]},
  {id:"la-forro", r:"latin", n:"Forró", x:2974, y:3703, to:["la-samba"], al:[
    ["Luiz Gonzaga","Luiz Gonzaga Volta Pra Curtir","1972","Forró"],
    ["Alceu Valença","Cavalo de Pau","1982","Forró"]]},
  {id:"la-forro2", r:"latin", n:"Forró, deeper", x:2942, y:3562, to:["la-forro"], al:[
    ["Jackson do Pandeiro","O Cabra da Peste","1966","Forró"],
    ["Falamansa","Deixa Entrar...","2000","Forró"],
    ["Genival Lacerda","Genival Lacerda","","Forró"]]},
  {id:"la-reg", r:"latin", n:"Reggaeton", k:"entry", x:3484, y:3946, to:["la-bossa"], al:[
    ["Bad Bunny","Un Verano Sin Ti","2022","Reggaeton"],
    ["Daddy Yankee","Barrio Fino","2004","Reggaetón"]]},
  {id:"la-reg2", r:"latin", n:"Reggaeton pioneers", x:3636, y:3903, to:["la-reg"], al:[
    ["Tego Calderón","El Abayarde","2002","Reggaeton"],
    ["Don Omar","The Last Don","2003","Reggaeton"],
    ["Ivy Queen","Diva","2003","Reggaeton"]]},
  {id:"la-bunny", r:"latin", n:"Bad Bunny", x:3607, y:4040, to:["la-reg"], al:[
    ["Bad Bunny","DeBÍ TiRAR MáS FOToS","2025","Reggaeton"],
    ["Bad Bunny","YHLQMDLG","2020","Reggaeton"],
    ["Bad Bunny","X 100PRE","2018","Trap Latino"]]},
  {id:"la-pop", r:"latin", n:"Latin pop", x:3334, y:4010, to:["la-reg","po-dance"], al:[
    ["Selena","Amor Prohibido","1994","Latin Pop"],
    ["Shakira","¿Dónde Están los Ladrones?","1998","Pop Rock"],
    ["KAROL G","MAÑANA SERÁ BONITO","2023","Reggaeton/Latin Pop"]]},
  {id:"la-salsa", r:"latin", n:"Salsa core", k:"core", x:3309, y:4167, to:["la-pop"], al:[
    ["Willie Colón","Lo Mato","","salsa"],
    ["Willie Colón & Rubén Blades","Siembra","1978","Salsa"],
    ["Celia Cruz & Johnny Pacheco","Celia & Johnny","1974","Salsa"],
    ["Héctor Lavoe","De Ti Depende","1976","Salsa"]]},
  {id:"la-salsa2", r:"latin", n:"Salsa, deeper", x:3445, y:4108, to:["la-salsa"], al:[
    ["Grupo Niche","Cielo de Tambores","1990","Salsa"],
    ["Eddie Palmieri","The Sun of Latin Music","1974","Salsa"]]},
  {id:"la-son", r:"latin", n:"Son cubano", x:3447, y:4247, to:["la-salsa","ja-vocal2"], al:[
    ["Buena Vista Social Club","Buena Vista Social Club","1997","Son Cubano"],
    ["Ibrahim Ferrer","Ibrahim Ferrer (Buena Vista Social Club Presents)","1999","Son Cubano"]]},
  {id:"la-son2", r:"latin", n:"Son cubano, deeper", x:3597, y:4263, to:["la-son"], al:[
    ["Afro-Cuban All Stars","A Toda Cuba le Gusta","1997","Son Cubano"],
    ["Sierra Maestra","¡Dundunbanza!","1994","Son Cubano"],
    ["Los Van Van","Llegó... Van Van","1999","Son Cubano"]]},
  {id:"la-bach", r:"latin", n:"Bachata and merengue", x:3287, y:4316, to:["la-salsa"], al:[
    ["Juan Luis Guerra 4.40","Bachata Rosa","1990","Bachata"],
    ["Juan Luis Guerra 4.40","Ojalá que Llueva Café","","Merengue / Bachata"],
    ["Aventura","The Last","2009","Bachata"]]},
  {id:"la-bach2", r:"latin", n:"Bachata, deeper", x:3359, y:4443, to:["la-bach"], al:[
    ["Romeo Santos","Utopia","2019","Bachata"],
    ["Zacarias Ferreira","El Triste","","Bachata"],
    ["Joe Veras","Con Mas Amor","1996","Bachata"]]},
  {id:"la-cumbia", r:"latin", n:"Cumbia", x:3152, y:4202, to:["la-salsa"], al:[
    ["Los Ángeles Azules","De Plaza en Plaza","2018","Cumbia"],
    ["Totó la Momposina","La Candela Viva","1993","Cumbia"]]},
  {id:"la-cumbia2", r:"latin", n:"Cumbia, deeper", x:3077, y:4333, to:["la-cumbia"], al:[
    ["Los Gaiteros de San Jacinto","Un Fuego de Sangre Pura","2006","Cumbia"],
    ["Celso Piña","Barrio Bravo","2001","Cumbia"],
    ["Juaneco y Su Combo","The Birth of Jungle Cumbia","2008","Cumbia"]]},
  {id:"la-digi", r:"latin", n:"Digital cumbia", x:3001, y:4174, to:["la-cumbia"], al:[
    ["Bomba Estéreo","Elegancia Tropical","2012","Electro-Cumbia"],
    ["Chancha Vía Circuito","Río Arriba","2010","Digital Cumbia"],
    ["Dengue Dengue Dengue!","Siete Raíces","2018","Tropical Bass"]]},
  {id:"la-andes", r:"latin", n:"Andean electronica", x:2869, y:4104, to:["la-digi","el-down2"], al:[
    ["Nicola Cruz","Prender el Alma","2015","Andean Electronica"],
    ["Nicola Cruz","Siku","2019","Andean Downtempo"]]},
  {id:"la-mex", r:"latin", n:"Mexican regional", x:3183, y:4021, to:["la-pop"], al:[
    ["Lila Downs","La Cantina","2006","Mexican Regional"],
    ["Peso Pluma","GÉNESIS","2023","Regional Mexican/Corridos"]]},
  {id:"la-mex2", r:"latin", n:"Mexican regional, deeper", x:3038, y:3991, to:["la-mex"], al:[
    ["Juan Gabriel","Recuerdos","1984","Mexican Regional"],
    ["Chavela Vargas","en Carnegie Hall","2004","Mexican Regional"],
    ["Los Tigres del Norte","Jefe de Jefes","1997","Mexican Regional"]]},
  {id:"la-rock", r:"latin", n:"Latin rock", x:3235, y:3898, to:["la-pop","ro-psych2"], al:[
    ["Santana","Supernatural","1999","Rock/Latin"],
    ["Los Lobos","How Will the Wolf Survive?","1984","Tex-Mex"],
    ["Manu Chao","Clandestino","1998","Latin Alternative"]]},
  {id:"la-nueva", r:"latin", n:"Nueva canción", x:3381, y:3627, to:["la-brazil","fo-core"], al:[
    ["Mercedes Sosa","Mujeres Argentinas","1969","Nueva Canción"],
    ["Violeta Parra","Las Últimas Composiciones","1966","Nueva Canción"]]},
  {id:"la-nueva2", r:"latin", n:"Nueva canción, deeper", x:3386, y:3478, to:["la-nueva"], al:[
    ["Víctor Jara","El Derecho de Vivir en Paz","1971","Nueva Canción"],
    ["Quilapayún","Cantata Santa María de Iquique","1970","Nueva Canción"],
    ["Silvio Rodríguez","Días y Flores","1975","Nueva Canción"]]},
  {id:"la-tango", r:"latin", n:"Tango", x:3532, y:3602, to:["la-nueva"], al:[
    ["Gotan Project","La revancha del tango","2001","Tango"],
    ["Astor Piazzolla","Tango: Zero Hour","1986","Tango"]]},
  {id:"la-tango2", r:"latin", n:"Tango, deeper", x:3675, y:3644, to:["la-tango"], al:[
    ["Roberto Goyeneche & Aníbal Troilo","¿Te Acordás... Polaco?","1971","Tango"],
    ["Osvaldo Pugliese","Presentando a Osvaldo Pugliese","1965","Tango"],
    ["Carlos Gardel","El Dia Que Me Quieras Y Sus Exitos","1935","Tango"]]},
  {id:"ca-in", r:"caribbean", n:"Reggae", k:"entry", x:3675, y:3033, to:["la-reg"], al:[
    ["Bob Marley and the Wailers","Legend","1984","Reggae"],
    ["Jimmy Cliff and Various Artists","The Harder They Come","1972","Reggae"]]},
  {id:"ca-core", r:"caribbean", n:"Reggae core", k:"core", x:3521, y:3063, to:["ca-in"], al:[
    ["Bob Marley and the Wailers","Exodus","1977","Reggae"],
    ["Bob Marley and the Wailers","Catch a Fire","1973","Reggae"],
    ["Toots & The Maytals","Funky Kingston","1973","Reggae"],
    ["Burning Spear","Marcus Garvey","1975","Reggae"]]},
  {id:"ca-reg2", r:"caribbean", n:"Roots reggae", x:3549, y:2908, to:["ca-core"], al:[
    ["Culture","Two Sevens Clash","1977","Reggae"],
    ["Peter Tosh","Legalize It","1976","Reggae"]]},
  {id:"ca-dub", r:"caribbean", n:"Ska and rocksteady", x:3390, y:2981, to:["ca-core"], al:[
    ["The Skatalites","Ska Authentic, Vol. 1","1964","Dub / Ska & Rocksteady"],
    ["Alton Ellis","Mr Soul of Jamaica","1967","Dub / Ska & Rocksteady"]]},
  {id:"ca-dub2", r:"caribbean", n:"Dub", x:3400, y:3161, to:["ca-core"], al:[
    ["Augustus Pablo","King Tubbys Meets Rockers Uptown","1976","Dub / Ska & Rocksteady"],
    ["Lee \"Scratch\" Perry & The Upsetters","Super Ape","1976","Dub / Ska & Rocksteady"],
    ["King Tubby","Dub From The Roots","1974","Dub / Ska & Rocksteady"]]},
  {id:"ca-hall", r:"caribbean", n:"Dancehall", x:3572, y:3213, to:["ca-core"], al:[
    ["Sean Paul","Dutty Rock","2002","Dancehall"],
    ["Beenie Man","Art and Life","2000","Dancehall"]]},
  {id:"ca-hall2", r:"caribbean", n:"Dancehall, deeper", x:3611, y:3358, to:["ca-hall"], al:[
    ["Buju Banton","'Til Shiloh","1995","Dancehall"],
    ["Yellowman","Mister Yellowman","1982","Dancehall"],
    ["Sister Nancy","One Two","1982","Dancehall"]]},
  {id:"ca-cal", r:"caribbean", n:"Calypso and soca", x:3823, y:3016, to:["ca-in"], al:[
    ["Harry Belafonte","Calypso","1956","Calypso & Soca"],
    ["Calypso Rose","Far from Home","2016","Calypso & Soca"]]},
  {id:"ca-cal2", r:"caribbean", n:"Calypso, deeper", x:3894, y:3147, to:["ca-cal"], al:[
    ["Mighty Sparrow","Hot and Sweet","1974","Calypso & Soca"],
    ["Lord Shorty","Endless Vibrations","1974","Calypso & Soca"],
    ["David Rudder","Blessed","1988","Calypso & Soca"]]},
  {id:"af-in", r:"africa", n:"Afrobeats", k:"entry", x:2824, y:3066, to:["ca-hall"], al:[
    ["Wizkid","Made In Lagos","2020","Afrobeats"],
    ["Burna Boy","African Giant","2019","Afrobeats"]]},
  {id:"af-beats2", r:"africa", n:"Afrobeats, deeper", x:2906, y:3190, to:["af-in"], al:[
    ["Davido","Timeless","2023","Afrobeats"],
    ["Asake","Mr. Money With The Vibe","2022","Afrobeats"],
    ["Rema","Rave & Roses","2022","Afrobeats"]]},
  {id:"af-ama", r:"africa", n:"Amapiano", x:2754, y:3212, to:["af-in"], al:[
    ["Tyla","TYLA","2024","Amapiano"],
    ["Kabza De Small & DJ Maphorisa","Scorpion Kings","2019","Amapiano"]]},
  {id:"af-ama2", r:"africa", n:"Amapiano, deeper", x:2825, y:3348, to:["af-ama"], al:[
    ["Focalistic","Sghubu Ses Excellent","2021","Amapiano"],
    ["Young Stunna","Notumato","2021","Amapiano"],
    ["Kelvin Momo","Amukelani","2022","Amapiano"],
    ["Kabza De Small","I Am the King of Amapiano: Sweet & Dust","2020","Amapiano"]]},
  {id:"af-kwaito", r:"africa", n:"Kwaito", x:2618, y:3283, to:["af-ama"], al:[
    ["Brenda Fassie","Memeza","1997","Kwaito"],
    ["Mandoza","Nkalakatha","2000","Kwaito"]]},
  {id:"af-kwaito2", r:"africa", n:"Kwaito, deeper", x:2629, y:3431, to:["af-kwaito"], al:[
    ["TKZee","Halloween","1998","Kwaito"],
    ["Zola","Mdlwembe","2000","Kwaito"],
    ["Bongo Maffin","The Concerto","1998","Kwaito"]]},
  {id:"af-town", r:"africa", n:"South African township", x:2467, y:3278, to:["af-kwaito","fo-simon"], al:[
    ["Various Artists","The Indestructible Beat of Soweto","","Mbaqanga"],
    ["Ladysmith Black Mambazo","Shaka Zulu","1987","Isicathamiya"],
    ["Miriam Makeba","Pata Pata","1967","Marabi / Folk"]]},
  {id:"af-afrobeat", r:"africa", n:"Afrobeat core", k:"core", x:2719, y:2942, to:["af-in"], al:[
    ["Fela Kuti & Africa 70","Zombie","1976","Classic Afrobeat"],
    ["Fela Ransome Kuti & Africa 70","Expensive Shit","","Afrobeat"],
    ["Tony Allen","Progress, Jealousy","1975","Classic Afrobeat"],
    ["The Lijadu Sisters","Danger","1976","Classic Afrobeat"]]},
  {id:"af-afro2", r:"africa", n:"Afrobeat, deeper", x:2647, y:3072, to:["af-afrobeat"], al:[
    ["Segun Bucknor","Who Say I Tire","","Classic Afrobeat"],
    ["Geraldo Pino","Heavy Heavy Heavy","","Classic Afrobeat"],
    ["Osibisa","Osibisa","","Highlife / Afro-rock"]]},
  {id:"af-high", r:"africa", n:"Highlife", x:2560, y:2953, to:["af-afrobeat"], al:[
    ["Prince Nico Mbarga & Rocafil Jazz","Sweet Mother","1976","Highlife"],
    ["Ebo Taylor","Love & Death","2010","Highlife"]]},
  {id:"af-high2", r:"africa", n:"Highlife, deeper", x:2442, y:3051, to:["af-high"], al:[
    ["K. Frimpong","The Blue Album","1976","Highlife"],
    ["Pat Thomas & Kwashibu Area Band","Pat Thomas & Kwashibu Area Band","2015","Highlife"],
    ["Gyedu-Blay Ambolley","Simigwa","1975","Highlife"]]},
  {id:"af-juju", r:"africa", n:"Jùjú", x:2436, y:2868, to:["af-high"], al:[
    ["King Sunny Adé","Juju Music","1982","Jùjú"],
    ["King Sunny Adé","The Best of the Classic Years","","Jùjú"]]},
  {id:"af-juju2", r:"africa", n:"Jùjú, deeper", x:2424, y:2721, to:["af-juju"], al:[
    ["Segun Adewale","Ojo Je","","Jùjú"],
    ["Chief Commander Ebenezer Obey","Je Ka Jo (Let Us Dance)","1983","Jùjú"],
    ["I. K. Dairo","Ashiko","1990","Jùjú"],
    ["Sir Shina Peters","Ace (Afro Juju Series 1)","1989","Jùjú"]]},
  {id:"af-mbal", r:"africa", n:"Mbalax", x:2981, y:3032, to:["af-in"], al:[
    ["Youssou N'Dour","Immigrés","1984","Mbalax"],
    ["Cheikh Lô","Né la thiass","1996","Mbalax"]]},
  {id:"af-mbal2", r:"africa", n:"Mbalax, deeper", x:2986, y:2881, to:["af-mbal"], al:[
    ["Omar Pene & Super Diamono","Diamono Groove","","Mbalax"],
    ["Thione Seck","Demb","2005","Mbalax"],
    ["Orchestra Baobab","Specialist in All Styles","2002","Mbalax"]]},
  {id:"af-souk", r:"africa", n:"Soukous", x:3125, y:2980, to:["af-mbal"], al:[
    ["Franco and Tabuley","Omona Wapi","1984","Soukous"],
    ["Kanda Bongo Man","Kwassa Kwassa","1989","Soukous"]]},
  {id:"af-souk2", r:"africa", n:"Soukous, deeper", x:3178, y:2841, to:["af-souk"], al:[
    ["Zaïko Langa Langa","Nippon Banzai Au Japon","1986","Soukous"],
    ["Koffi Olomide","Haut de gamme / Koweït, rive gauche","1992","Soukous"],
    ["Papa Wemba","Le Voyageur","1992","Soukous"]]},
  {id:"af-desert", r:"africa", n:"Desert blues", x:3077, y:3153, to:["af-mbal","bl-core"], al:[
    ["Ali Farka Touré & Ry Cooder","Talking Timbuktu","1994","Desert Blues"],
    ["Mdou Moctar","Afrique Victime","2021","Desert Blues"]]},
  {id:"af-desert2", r:"africa", n:"Desert blues, deeper", x:3103, y:3300, to:["af-desert"], al:[
    ["Tinariwen","Aman Iman: Water Is Life","2007","Desert Blues"],
    ["Oumou Sangaré","Moussolou","1989","Desert Blues"],
    ["Salif Keita","Soro","1987","Desert Blues"]]},
  {id:"af-ethio", r:"africa", n:"Ethio-jazz", x:2667, y:2796, to:["af-afrobeat","ja-spirit"], al:[
    ["Mulatu Astatke","Mulatu Plays Mulatu","2025","Ethio-Jazz"],
    ["Mulatu Astatke","Mulatu Of Ethiopia","1972","Ethio-jazz"]]},
  {id:"af-ethio2", r:"africa", n:"Ethio-jazz, deeper", x:2671, y:2647, to:["af-ethio"], al:[
    ["Alemayehu Eshete","Ethiopiques, Vol. 9: Alèmayèhu Eshèté 1969-1974","1997","Ethio-jazz"],
    ["Mahmoud Ahmed","Ethiopiques, Vol. 7: Erè mèla mèla 1975-1978","1999","Ethio-jazz"],
    ["Hailu Mergia & The Walias","Tche Belew","1977","Ethio-jazz"],
    ["Getatchew Mekurya","Ethiopiques, Vol. 14: Negus of Ethiopian Sax","2003","Ethio-jazz"]]},
  {id:"af-zam", r:"africa", n:"Zamrock", x:2820, y:2822, to:["af-afrobeat","ro-psych3"], al:[
    ["WITCH","Lazy Bones!!","1975","Zamrock / Afro-psych"],
    ["Amanaz","Africa","1975","Zamrock / Afro-psych"]]},
  {id:"af-zam2", r:"africa", n:"Zamrock, deeper", x:2885, y:2686, to:["af-zam"], al:[
    ["Paul Ngozi & The Ngozi Family","45,000 Volts","1977","Zamrock / Afro-psych"],
    ["Marijata","This Is Marijata","1976","Zamrock / Afro-psych"],
    ["Ofege","Try and Love","1973","Zamrock / Afro-psych"]]},
  {id:"mn-in", r:"mena", n:"Arabic pop", k:"entry", x:3531, y:2429, to:["af-desert"], al:[
    ["Amr Diab","Nour El Ein","1996","Arabic Pop & Tarab"],
    ["Nancy Ajram","Ya Tabtab","2006","Arabic Pop & Tarab"]]},
  {id:"mn-core", r:"mena", n:"Arabic classics core", k:"core", x:3401, y:2350, to:["mn-in"], al:[
    ["Umm Kulthum","Oum Kalsoum the Legend","1964","Arabic Pop & Tarab"],
    ["Warda","Batwanes Beek","","Arabic Pop & Tarab"],
    ["Mohamed Mounir","Hadootah Masreya","1987","Arabic Pop & Tarab"]]},
  {id:"mn-lev", r:"mena", n:"Levantine", x:3516, y:2578, to:["mn-in"], al:[
    ["Mashrou' Leila","Raasük","2013","Levantine"],
    ["Yasmine Hamdan","Ya Nass","2013","Levantine"]]},
  {id:"mn-lev2", r:"mena", n:"Levantine, deeper", x:3557, y:2719, to:["mn-lev"], al:[
    ["Ziad Rahbani","Bil Afrah","","Levantine"],
    ["Omar Souleyman","Wenu Wenu","2013","Levantine"],
    ["Marcel Khalife","Promises of the Storm","1976","Levantine"]]},
  {id:"mn-rai", r:"mena", n:"Rai", x:3671, y:2372, to:["mn-in"], al:[
    ["Khaled","Khaled","1992","Rai"],
    ["Cheb Mami","Meli Meli","1998","Rai"]]},
  {id:"mn-rai2", r:"mena", n:"Rai, deeper", x:3790, y:2461, to:["mn-rai"], al:[
    ["Cheb Hasni","Cheb Hasni","","Rai"],
    ["Cheikha Rimitti","Nouar","2000","Rai"],
    ["Sahraoui & Fadela","Walli","","Rai"]]},
  {id:"mn-gnawa", r:"mena", n:"Gnawa", x:3697, y:2224, to:["mn-rai"], al:[
    ["Hassan Hakmoun","The Fire Within: Gnawa Music of Morocco","","Gnawa"],
    ["Asmaa Hamzaoui & Bnat Timbouktou","Oulad Lghaba","2019","Gnawa"]]},
  {id:"mn-gnawa2", r:"mena", n:"Gnawa, deeper", x:3678, y:2077, to:["mn-gnawa"], al:[
    ["Mahmoud Guinia","Colours of the Night","","Gnawa"],
    ["Hamid El Kasri","Roots & Plugged","","Gnawa"],
    ["Maâlem Mokhtar Gania & Bill Laswell","TAGNAWWIT - Holy Black Gnawa Trance","","Gnawa"]]},
  {id:"mn-turk", r:"mena", n:"Turkish pop", x:3382, y:2198, to:["mn-core"], al:[
    ["Tarkan","Ölürüm Sana","1997","Turkish Pop"],
    ["Sezen Aksu","Gülümse","1991","Turkish Pop"]]},
  {id:"mn-turk2", r:"mena", n:"Turkish pop, deeper", x:3430, y:2056, to:["mn-turk"], al:[
    ["Orhan Gencebay","Bir Teselli Ver","1972","Turkish Pop"],
    ["Müslüm Gürses","Küskünüm","1980","Turkish Pop"],
    ["Ajda Pekkan","Süperstar 83","1983","Turkish Pop"]]},
  {id:"mn-anat", r:"mena", n:"Anatolian rock", x:3236, y:2168, to:["mn-turk","ro-tame"], al:[
    ["Altin Gün","Gece","2019","Anatolian Rock"],
    ["Erkin Koray","Elektronik Türküler","1974","Anatolian Rock"]]},
  {id:"mn-anat2", r:"mena", n:"Anatolian rock, deeper", x:3129, y:2272, to:["mn-anat"], al:[
    ["Moğollar","Anatolian Sun","","Anatolian Rock"],
    ["Barış Manço","2023","1975","Anatolian Rock"],
    ["Cem Karaca","Yoksulluk Kader Olamaz","1977","Anatolian Rock"]]},
  {id:"mn-pers", r:"mena", n:"Persian", x:3293, y:2456, to:["mn-core"], al:[
    ["Dariush","Be Man Nagoo Dooset Daram","1982","Persian"],
    ["Googoosh","Googoosh - Pol","1975","Persian"]]},
  {id:"mn-pers2", r:"mena", n:"Persian, deeper", x:3226, y:2588, to:["mn-pers"], al:[
    ["Mohammad Reza Shajarian","Bidad","1985","Persian"],
    ["Hossein Alizadeh","Ney Nava","1983","Persian"],
    ["Kourosh Yaghmaei","Back from the Brink","2011","Persian"]]},
  {id:"sa-in", r:"southasia", n:"Film songs", k:"entry", x:1244, y:962, to:["mn-core"], al:[
    ["A.R. Rahman","Dil Se (Original Motion Picture Soundtrack)","1998","Filmi / Bollywood"],
    ["Jatin-Lalit","Dilwale Dulhania Le Jayenge","1995","Filmi / Bollywood"]]},
  {id:"sa-film2", r:"southasia", n:"Film songs, deeper", x:1370, y:1048, to:["sa-in"], al:[
    ["S.D. Burman","Guide","1965","Filmi / Bollywood"],
    ["Naushad","Mughal-E-Azam","1960","Filmi / Bollywood"],
    ["R.D. Burman","Sholay","1975","Filmi / Bollywood"]]},
  {id:"sa-bhan", r:"southasia", n:"Bhangra", x:1342, y:846, to:["sa-in"], al:[
    ["Panjabi MC","The Album","2003","Bhangra"],
    ["Diljit Dosanjh","G.O.A.T.","2020","Bhangra"]]},
  {id:"sa-bhan2", r:"southasia", n:"Bhangra, deeper", x:1309, y:701, to:["sa-bhan"], al:[
    ["Daler Mehndi","Bolo Ta Ra Ra","1995","Bhangra"],
    ["Alaap","Teri Chunni De Sitare","1983","Bhangra"],
    ["Gurdas Maan","Maan Punjab Da","","Bhangra"]]},
  {id:"sa-ghaz", r:"southasia", n:"Ghazal", x:1086, y:955, to:["sa-in"], al:[
    ["Jagjit Singh & Chitra Singh","The Unforgettables Jagjit And Chitra Singh","1976","Ghazal"],
    ["Asha Bhosle & Ghulam Ali","Meraj-e-Ghazal","1983","Ghazal"]]},
  {id:"sa-ghaz2", r:"southasia", n:"Ghazal, deeper", x:1093, y:801, to:["sa-ghaz"], al:[
    ["Mehdi Hassan","Golden Collection","1995","Ghazal"],
    ["Begum Akhtar","Aye Mohabat Tere Anjam Pe Rona Aaya","1979","Ghazal"],
    ["Farida Khanum","Malika-E-Ghazal Farida Khanum","2007","Ghazal"]]},
  {id:"sa-qaw", r:"southasia", n:"Qawwali", x:939, y:908, to:["sa-ghaz"], al:[
    ["Nusrat Fateh Ali Khan","Shahen-Shah (Real World Gold)","1989","Qawwali"],
    ["Sabri Brothers","Their Best Ever Qawwali Collection","1975","Qawwali"]]},
  {id:"sa-qaw2", r:"southasia", n:"Qawwali, deeper", x:866, y:778, to:["sa-qaw"], al:[
    ["Rizwan-Muazzam Qawwali","At the Feet of the Beloved","","Qawwali"],
    ["Aziz Mian","Teri Soorat Nigahon Mein, Vol. 1","1975","Qawwali"],
    ["Abida Parveen","Raqs-e-Bismil","2000","Qawwali"]]},
  {id:"sa-hind", r:"southasia", n:"Hindustani classical", x:1033, y:1103, to:["sa-ghaz"], al:[
    ["Shivkumar Sharma, Brijbhushan Kabra & Hariprasad Chaurasia","Call Of The Valley","1967","Hindustani Classical"],
    ["Ravi Shankar","Three Ragas","1956","Hindustani Classical"]]},
  {id:"sa-hind2", r:"southasia", n:"Hindustani, deeper", x:898, y:1173, to:["sa-hind"], al:[
    ["Ali Akbar Khan","Garden of Dreams","1955","Hindustani Classical"],
    ["Bismillah Khan","Shehnai - Ustad Bismillah Khan","1962","Hindustani Classical"],
    ["Pandit Bhimsen Joshi","The Best Of Bhimsen Joshi","1960s","Hindustani Classical"]]},
  {id:"sa-carn", r:"southasia", n:"Carnatic", x:1129, y:1220, to:["sa-hind","ja-fusion"], al:[
    ["Shakti with John McLaughlin","Shakti with John McLaughlin","1976","Carnatic"],
    ["Ilaiyaraaja","How to Name It?","1986","Carnatic"]]},
  {id:"sa-carn2", r:"southasia", n:"Carnatic, deeper", x:1269, y:1270, to:["sa-carn"], al:[
    ["Dr. M. Balamuralikrishna","Thillanas","","Carnatic"],
    ["U. Srinivas","Rama Sreerama","1994","Carnatic"],
    ["Lalgudi G. Jayaraman","Violin - Lalgudi G. Jayaraman","1980s","Carnatic"]]},
  {id:"ea-in", r:"eastasia", n:"City pop", k:"entry", x:1578, y:5052, to:["po-synth"], al:[
    ["Mariya Takeuchi","VARIETY (30th Anniversary Edition)","1984","City Pop"],
    ["Anri","Timely!!","1983","City Pop"]]},
  {id:"ea-city2", r:"eastasia", n:"City pop, deeper", x:1664, y:4927, to:["ea-in"], al:[
    ["Junko Ohashi","Tea For Tears","","City pop"],
    ["Taeko Onuki","SUNSHOWER","1977","City Pop"],
    ["Eiichi Ohtaki","A LONG VACATION","1981","City Pop"],
    ["Miki Matsubara","Pocket Park (Remastered)","1980","City Pop"]]},
  {id:"ea-jpop", r:"eastasia", n:"J-pop", x:1423, y:5062, to:["ea-in"], al:[
    ["Hikaru Utada","First Love","1999","J-pop"],
    ["Perfume","GAME","2008","J-pop"]]},
  {id:"ea-jpop2", r:"eastasia", n:"J-pop, deeper", x:1478, y:4917, to:["ea-jpop"], al:[
    ["Cornelius","Fantasma (Remastered)","1997","J-pop"],
    ["Kenshi Yonezu","STRAY SHEEP","2020","J-pop"],
    ["Mr.Children","Atomic Heart","1994","J-pop"]]},
  {id:"ea-ymo", r:"eastasia", n:"Japanese technopop", x:1719, y:5106, to:["ea-in","el-electro"], al:[
    ["Yellow Magic Orchestra","Solid State Survivor","1979","Technopop"]]},
  {id:"ea-fish", r:"eastasia", n:"Japanese dream pop", x:1329, y:4938, to:["ea-jpop","in-dream2"], al:[
    ["Fishmans","Long Season","1996","Neo-Psychedelia"],
    ["Fishmans","98.12.28 Otokotachi no wakare","1999","Dream Pop"]]},
  {id:"ea-psych", r:"eastasia", n:"Japanese psych", x:1206, y:4851, to:["ea-fish","ro-tame"], al:[
    ["Kikagaku Moyo","Masana Temples","2018","Japanese Psych"],
    ["Happy End","風街ろまん","1971","Japanese Psych"]]},
  {id:"ea-psych2", r:"eastasia", n:"Japanese psych, deeper", x:1292, y:4732, to:["ea-psych"], al:[
    ["Flower Travellin' Band","Make Up (Remastered)","1973","Japanese Psych"],
    ["Speed, Glue & Shinki","イヴ 前夜 (2017 Remaster)","1971","Japanese Psych"],
    ["Acid Mothers Temple & The Melting Paraiso U.F.O.","Absolutely Freak Out (Zap Your Mind!)","1997","Japanese Psych"]]},
  {id:"ea-kpop", r:"eastasia", n:"K-pop", k:"entry", x:1327, y:5198, to:["ea-jpop","po-now"], al:[
    ["IU","Palette","2017","K-pop"],
    ["BLACKPINK","The Album","2020","K-pop"]]},
  {id:"ea-kpop2", r:"eastasia", n:"K-pop, deeper", x:1253, y:5070, to:["ea-kpop"], al:[
    ["Red Velvet","Perfect Velvet - The 2nd Album","2017","K-pop"],
    ["f(x)","Pink Tape - The 2nd Album","2013","K-pop"],
    ["Seo Taiji and Boys","Seotaiji and Boys","1992","K-pop"],
    ["BTS","MAP OF THE SOUL : 7","2020","K-Pop"]]},
  {id:"ea-mando", r:"eastasia", n:"Mandopop", x:1167, y:5176, to:["ea-kpop"], al:[
    ["Jay Chou","Fantasy (范特西)","2001","Mandopop"],
    ["Teresa Teng","淡淡幽情 (Dandan Youqing)","1983","Mandopop"]]},
  {id:"ea-mando2", r:"eastasia", n:"Mandopop, deeper", x:1061, y:5062, to:["ea-mando"], al:[
    ["王菲","浮躁","","dream pop / Chinese Pop"],
    ["Deserts Chang","城市","2009","Mandopop"],
    ["羅大佑","未來的主人翁","1983","Mandopop"],
    ["No Party For Cao Dong","醜奴兒","2016","Mandopop"]]},
  {id:"ea-canto", r:"eastasia", n:"Cantopop", x:1031, y:5234, to:["ea-mando"], al:[
    ["Eason Chan","U87","2005","Cantopop"],
    ["Leslie Cheung","Summer Romance","1987","Cantopop"]]},
  {id:"ea-canto2", r:"eastasia", n:"Cantopop, deeper", x:926, y:5335, to:["ea-canto"], al:[
    ["Anita Mui","壞女孩","1985","Cantopop"],
    ["RubberBand","Apollo 18","2009","Cantopop"],
    ["Sandy Lam","野花","1991","Cantopop"]]},
  {id:"ea-opm", r:"eastasia", n:"Filipino OPM", x:1268, y:5345, to:["ea-kpop"], al:[
    ["Ben&Ben","LIMASAWA STREET","2019","OPM"],
    ["Eraserheads","Cutterpillow","1995","OPM"]]},
  {id:"ea-opm2", r:"eastasia", n:"OPM, deeper", x:1149, y:5439, to:["ea-opm"], al:[
    ["Up Dharma Down","Capacities","2012","OPM"],
    ["Freddie Aguilar","Anak","1978","OPM"],
    ["Hotdog","Unang Kagat","1974","OPM"],
    ["Rivermaya","Tuloy Ang Ligaya","","Opm / Pinoy rock"]]},
  {id:"ea-indo", r:"eastasia", n:"Indonesian pop", x:1316, y:5487, to:["ea-opm"], al:[
    ["Sheila on 7","Kisah Klasik Untuk Masa Depan","2000","Indonesian Pop"],
    ["Chrisye","Badai Pasti Berlalu","1977","Indonesian Pop"]]},
  {id:"ea-indo2", r:"eastasia", n:"Indonesian pop, deeper", x:1380, y:5619, to:["ea-indo"], al:[
    ["Koes Plus","Volume 2","","Indonesian Pop"],
    ["Iwan Fals","Sarjana Muda","1981","Indonesian Pop"],
    ["Rhoma Irama","Soneta: Begadang, Vol. 1","1973","Indonesian Pop"]]},
  {id:"ea-vpop", r:"eastasia", n:"V-pop", x:1454, y:5290, to:["ea-kpop"], al:[
    ["Hoàng Thùy Linh","Hoàng","2019","V-pop"],
    ["Sơn Tùng M-TP","m-tp M-TP","2017","V-pop"]]},
  {id:"ea-vpop2", r:"eastasia", n:"V-pop, deeper", x:1506, y:5431, to:["ea-vpop"], al:[
    ["Mỹ Tâm","Tâm 9","2017","V-pop"],
    ["Vũ.","Một Vạn Năm","2022","V-pop"],
    ["Khánh Ly","Sơn Ca 7 - Và Những Tình Khúc Trịnh Công Sơn (1974)","1974","V-pop"]]},
  {id:"ea-thai", r:"eastasia", n:"Thai pop", x:1604, y:5286, to:["ea-vpop"], al:[
    ["Bird Thongchai McIntyre","บูมเมอแรง","1990","Thai Pop"],
    ["Paradise Bangkok Molam International Band","21st Century Molam","2014","Thai Pop"]]},
  {id:"ea-thai2", r:"eastasia", n:"Thai pop, deeper", x:1721, y:5374, to:["ea-thai"], al:[
    ["Carabao","เมด อิน ไทยแลนด์","1984","Thai Pop"],
    ["Asanee & Wasan","บ้าหอบฟาง","1986","Thai Pop"],
    ["พุ่มพวง ดวงจันทร์","10 ปี พุ่มพวง ดวงจันทร์ ชุด, Vol. 1","1977","Thai Pop"]]},
  {id:"eu-in", r:"europe", n:"French chanson", k:"entry", x:3395, y:4885, to:["po-60s"], al:[
    ["Serge Gainsbourg","Histoire de Melody Nelson","1971","French Chanson"],
    ["Françoise Hardy","Tous les garçons et les filles","1962","French Chanson"]]},
  {id:"eu-chan2", r:"europe", n:"Chanson, deeper", x:3253, y:4944, to:["eu-in"], al:[
    ["Édith Piaf","La Vie En Rose","1950s","French Chanson"],
    ["Jacques Brel","Les Marquises","1977","French Chanson"],
    ["Barbara","Barbara chante Barbara","1964","French Chanson"],
    ["Brigitte Fontaine","Kekeland","","Art pop / French"]]},
  {id:"eu-kraut", r:"europe", n:"Krautrock core", k:"core", x:3291, y:4771, to:["eu-in"], al:[
    ["Can","Tago Mago","1971","Krautrock"],
    ["Neu!","Neu!","1972","Motorik"],
    ["Faust","Faust IV","1973","Krautrock"],
    ["Harmonia","Musik von Harmonia","1974","Krautrock"]]},
  {id:"eu-kraut2", r:"europe", n:"Krautrock, deeper", x:3229, y:4636, to:["eu-kraut"], al:[
    ["Can","Ege Bamyası","1972","Krautrock"],
    ["Cluster","Zuckerzeit","1974","Kosmische"],
    ["Amon Düül II","Yeti","1970","Krautrock"]]},
  {id:"eu-ital", r:"europe", n:"Italian cantautori", x:3540, y:4813, to:["eu-in"], al:[
    ["Lucio Dalla","Lucio Dalla","","Canzone d'autore / Soft rock"],
    ["Franco Battiato","La voce del padrone","1981","Italian Cantautori"]]},
  {id:"eu-ital2", r:"europe", n:"Cantautori, deeper", x:3469, y:4679, to:["eu-ital"], al:[
    ["Lucio Dalla","Come E' Profondo Il Mare","1977","Italian Cantautori"],
    ["Fabrizio De André","Creuza de ma","1984","Italian Cantautori"],
    ["Lucio Battisti","Anima latina","1974","Italian Cantautori"],
    ["Francesco Guccini","Radici","1972","Italian Cantautori"]]},
  {id:"eu-flam", r:"europe", n:"Flamenco", x:3636, y:4687, to:["eu-ital","la-tango"], al:[
    ["ROSALÍA","El Mal Querer","2018","Flamenco Nuevo"],
    ["Camarón de la Isla","La Leyenda del Tiempo","1979","Flamenco"]]},
  {id:"eu-flam2", r:"europe", n:"Flamenco, deeper", x:3623, y:4535, to:["eu-flam"], al:[
    ["Paco de Lucía","Fuente y Caudal","1973","Flamenco"],
    ["Lole Y Manuel","Nuevo dia","1975","Flamenco"],
    ["Vicente Amigo","Ciudad De Las Ideas","2000","Flamenco"]]},
  {id:"eu-fado", r:"europe", n:"Fado", x:3786, y:4678, to:["eu-flam"], al:[
    ["Mariza","Fado em mim","2001","Fado"],
    ["Ana Moura","Desfado","2012","Fado"]]},
  {id:"eu-fado2", r:"europe", n:"Fado, deeper", x:3912, y:4756, to:["eu-fado"], al:[
    ["Amália Rodrigues","Com que voz","1970","Fado"],
    ["Carlos do Carmo","Um Homem na Cidade","1977","Fado"],
    ["António Zambujo","Guia","2010","Fado"]]},
  {id:"eu-greek", r:"europe", n:"Greek songs", x:3655, y:4922, to:["eu-ital"], al:[
    ["Haris Alexiou","12 Laika Tragoudia","1975","Éntekhno / Greek"],
    ["Manos Hadjidakis","O Megalos Erotikos","1972","Éntekhno / Greek"]]},
  {id:"eu-greek2", r:"europe", n:"Greek songs, deeper", x:3802, y:4958, to:["eu-greek"], al:[
    ["Mikis Theodorakis & Grigoris Bithikotsis","Epitaphios","1960","Éntekhno / Greek"],
    ["Dionysis Savvopoulos","Fortigo","1966","Éntekhno / Greek"],
    ["Roza Eskenazi","Rembétissa","1996","Éntekhno / Greek"]]},
  {id:"eu-balk", r:"europe", n:"Balkan", x:3652, y:5072, to:["eu-greek"], al:[
    ["Goran Bregović","Underground (Original Motion Picture Soundtrack)","1995","Balkan / Yugoslav"],
    ["Bulgarian State Television Female Choir","Le Mystère des Voix Bulgares","1975","Balkan / Yugoslav"]]},
  {id:"eu-balk2", r:"europe", n:"Balkan, deeper", x:3651, y:5218, to:["eu-balk"], al:[
    ["Bijelo Dugme","Bitanga i princeza","1979","Balkan / Yugoslav"],
    ["Idoli","Odbrana I Poslednji Dani","1982","Balkan / Yugoslav"],
    ["Ekatarina Velika","S' vetrom uz lice","1986","Balkan / Yugoslav"]]},
  {id:"eu-nord", r:"europe", n:"Nordic folk", x:3404, y:5037, to:["eu-in","fo-brfolk"], al:[
    ["Wardruna","Runaljod – Yggdrasil","2013","Nordic Folk"],
    ["Jan Johansson","Jazz på svenska","1964","Nordic Folk"]]},
  {id:"eu-nord2", r:"europe", n:"Nordic folk, deeper", x:3368, y:5182, to:["eu-nord"], al:[
    ["Mari Boine","Gula Gula - Hør Stammødrenes Stemme (2023 Remastered)","1989","Nordic Folk"],
    ["Hedningarna","Kaksi!","1992","Nordic Folk"],
    ["Värttinä","Seleniko","1992","Nordic Folk"]]},
  {id:"st-in", r:"score", n:"Scores and soundtracks", k:"entry", x:960, y:6094, to:["po-stage"], al:[
    ["Alan Menken","Hercules (Original Motion Picture Soundtrack)","","Ost / Movie soundtrack"],
    ["Christopher Larkin","Hollow Knight (Original Soundtrack)","","Cinematic Classical / ambient"],
    ["Joe Hisaishi","Spirited Away Soundtrack","2001","Film Score"],
    ["Japanese Breakfast","Sable (Original Video Game Soundtrack)","","ambient / ost"]]},
  {id:"st-game", r:"score", n:"Game music core", k:"core", x:832, y:5996, to:["st-in"], al:[
    ["Toby Fox","UNDERTALE Soundtrack","2015","Game Soundtrack"],
    ["C418","Minecraft - Volume Alpha","2011","Game Soundtrack / Ambient"],
    ["Lena Raine","Celeste (Original Soundtrack)","2018","Game Soundtrack"],
    ["Disasterpeace","Hyper Light Drifter (Original Game Soundtrack)","2016","Game Soundtrack"]]},
  {id:"st-film", r:"score", n:"Film score core", k:"core", x:1096, y:6010, to:["st-in"], al:[
    ["Hans Zimmer","Interstellar (Original Motion Picture Soundtrack)","2014","Film Score"],
    ["Howard Shore","The Lord of the Rings: The Fellowship of the Ring (Original Motion Picture Soundtrack)","2001","Film Score"],
    ["Vangelis","Blade Runner (Music From The Original Soundtrack)","1994","Electronic"],
    ["Ennio Morricone","The Good, The Bad and The Ugly (Original Motion Picture Soundtrack)","1966","Film Score"]]},
  {id:"st-mus", r:"score", n:"Musicals core", k:"core", x:1053, y:6219, to:["st-in"], al:[
    ["SIX","SIX: LIVE ON OPENING NIGHT (Original Broadway Cast Recording)","","Broadway / Musical"],
    ["Lin-Manuel Miranda","Hamilton (Original Broadway Cast Recording)","2015","Musical"],
    ["Original Broadway Cast of Into the Woods","Into the Woods (Original Broadway Cast Recording)","1988","Musical"],
    ["Stephen Sondheim","Sweeney Todd: The Demon Barber of Fleet Street (Original Broadway Cast Recording)","1979","Musical"]]},
  {id:"st-anim", r:"score", n:"Animated worlds", x:870, y:6222, to:["st-in"], al:[
    ["Joe Hisaishi","Princess Mononoke Soundtrack","1997","Film Score"],
    ["Joe Hisaishi","Howl's Moving Castle Soundtrack","2004","Film Score"],
    ["SEATBELTS","COWBOY BEBOP (Original Motion Picture Soundtrack)","1998","Jazz"],
    ["Joe Hisaishi","Kiki's Delivery Service Soundtrack Music Collection","1989","Film Score"]]},
  {id:"st-game2", r:"score", n:"Game music, quieter", x:714, y:6096, to:["st-game"], al:[
    ["ConcernedApe","Stardew Valley (Original Game Soundtrack)","2016","Game Soundtrack"],
    ["Austin Wintory","Journey (Original Video Game Soundtrack)","2012","Game Soundtrack"],
    ["Andrew Prahlow","Outer Wilds (Original Soundtrack)","2019","Game Soundtrack / Folk"],
    ["Ben Prunty","FTL: Faster Than Light - Original Soundtrack","2012","Game Soundtrack"]]},
  {id:"st-game3", r:"score", n:"Game music, louder", x:706, y:5908, to:["st-game","me-ind"], al:[
    ["Darren Korb","Hades: Original Soundtrack","2020","Game Soundtrack"],
    ["Jake Kaufman","Shovel Knight The Definitive Soundtrack","2014","Chiptune"],
    ["Kristofer Maddigan","Cuphead (Original Soundtrack)","2017","Big Band"],
    ["Mick Gordon","DOOM (Original Game Soundtrack)","2016","Industrial Metal"]]},
  {id:"st-rpg", r:"score", n:"Role-playing epics", x:877, y:5847, to:["st-game","ea-jpop"], al:[
    ["ATLUS Sound Team","PERSONA5 ORIGINAL SOUNDTRACK","2017","Acid Jazz"],
    ["MONACA","NieR:Automata Original Soundtrack","2017","Game Soundtrack"],
    ["Nobuo Uematsu","FINAL FANTASY VII Original Soundtrack","1997","Game Soundtrack"],
    ["SQUARE ENIX MUSIC","Chrono Cross Original Soundtrack","1999","Game Soundtrack"]]},
  {id:"st-film2", r:"score", n:"Quiet film scores", x:1124, y:5860, to:["st-film"], al:[
    ["Yann Tiersen","Le Fabuleux destin d'Amélie Poulain (Bande originale du film)","2001","Film Score"],
    ["Ryuichi Sakamoto","Merry Christmas, Mr. Lawrence","1983","Film Score"],
    ["Jonny Greenwood","Phantom Thread (Original Motion Picture Soundtrack)","2018","Film Score"],
    ["Eiko Ishibashi","Drive My Car Original Soundtrack","2021","Film Score / Jazz"]]},
  {id:"st-synth", r:"score", n:"Electronic scores", x:1245, y:6043, to:["st-film","el-berlin"], al:[
    ["Trent Reznor and Atticus Ross","The Social Network","2010","Electronic"],
    ["Disasterpeace","It Follows (Original Motion Picture Soundtrack)","2015","Electronic"],
    ["Daniel Lopatin","Uncut Gems - Original Motion Picture Soundtrack","2019","Electronic"],
    ["Mica Levi","Under the Skin","2014","Electronic"]]},
  {id:"st-mus2", r:"score", n:"Musicals, folk to rock", x:1064, y:6366, to:["st-mus"], al:[
    ["Anaïs Mitchell","Hadestown (Original Broadway Cast Recording)","2019","Musical / Folk"],
    ["Original Broadway Cast of Once: A New Musical","Once: A New Musical (Original Broadway Cast Recording)","2012","Musical / Folk"],
    ["Natasha, Pierre and the Great Comet of 1812 (Original Cast Recording)","Natasha, Pierre And The Great Comet Of 1812 (Original Cast Recording)","2013","Musical"],
    ["Original Broadway Cast of West Side Story","West Side Story (Original Broadway Cast Recording)","1957","Musical"]]},
  {id:"cl-in", r:"classical", n:"Classical", k:"entry", x:925, y:295, to:["in-chamber"], al:[
    ["Claude Debussy","Clair de Lune: Piano Works","","Classical/Piano"],
    ["Pascal Rogé","Satie: 3 Gymnopédies & Other Piano Works","1984","Classical"],
    ["Ludovico Einaudi","Una Mattina","2004","Modern Classical"],
    ["Max Richter","The Blue Notebooks","2004","Modern Classical"]]},
  {id:"cl-core", r:"classical", n:"Classical core", k:"core", x:858, y:153, to:["cl-in"], al:[
    ["Yo-Yo Ma","Bach: Unaccompanied Cello Suites","1983","Classical"],
    ["Nigel Kennedy","Vivaldi: The Four Seasons","1989","Classical"],
    ["Glenn Gould","Bach: The Goldberg Variations","1956","Classical"],
    ["Carlos Kleiber & Vienna Philharmonic","Beethoven: Symphony No. 5","1975","Classical"]]},
  {id:"cl-min", r:"classical", n:"Minimalism core", k:"core", x:1071, y:334, to:["cl-in","el-ambient"], al:[
    ["Philip Glass","Glassworks","1982","Minimalism"],
    ["Steve Reich","Music for 18 Musicians","1978","Minimalism"],
    ["Arvo Pärt","Tabula Rasa","1984","Minimalism"],
    ["Terry Riley","In C","1968","Minimalism"]]},
  {id:"cl-mod", r:"classical", n:"Modern composers", x:860, y:432, to:["cl-in","st-film2"], al:[
    ["Ólafur Arnalds","re:member","2018","Modern Classical"],
    ["Nils Frahm","Spaces","2013","Modern Classical"],
    ["Hania Rani","Esja","2019","Modern Classical"],
    ["Jóhann Jóhannsson","Orphée","2016","Modern Classical"]]},
  {id:"cl-indie", r:"classical", n:"Indie meets chamber", x:816, y:571, to:["cl-mod","fo-oddfolk"], al:[
    ["Sufjan Stevens","The BQE","2009","Modern Classical"],
    ["Owen Pallett","Heartland","2010","Baroque Pop"],
    ["Gabriel Kahane","Book of Travelers","2018","Chamber Folk"],
    ["Caroline Shaw & Attacca Quartet","Orange","2019","Modern Classical"]]},
  {id:"cl-piano", r:"classical", n:"Romantic piano", x:728, y:242, to:["cl-core","ja-score"], al:[
    ["Arthur Rubinstein","Chopin: Nocturnes","1967","Classical"],
    ["Martha Argerich","Chopin: Preludes","1977","Classical"]]},
  {id:"cl-orch", r:"classical", n:"Big orchestras", x:723, y:77, to:["cl-core","st-film"], al:[
    ["Leonard Bernstein & New York Philharmonic","Gershwin: Rhapsody in Blue","1959","Classical"],
    ["Charles Dutoit & Montreal Symphony Orchestra","Holst: The Planets","1987","Classical"],
    ["Pierre Boulez & Cleveland Orchestra","Stravinsky: The Rite of Spring","1970","Classical"]]},
  {id:"cl-20", r:"classical", n:"Haunted twentieth century", x:887, y:0, to:["cl-core"], al:[
    ["Dawn Upshaw, David Zinman & London Sinfonietta","Górecki: Symphony No. 3","1992","Classical"],
    ["Tashi","Messiaen: Quartet for the End of Time","1976","Classical"],
    ["Kronos Quartet","Black Angels","1990","Classical"]]},
  {id:"cl-min2", r:"classical", n:"Minimalism, further out", x:1205, y:389, to:["cl-min","in-postrock"], al:[
    ["Terry Riley","A Rainbow in Curved Air","1969","Minimalism"],
    ["Steve Reich","Different Trains / Electric Counterpoint","1989","Minimalism"],
    ["Meredith Monk","Dolmen Music","1981","Minimalism"],
    ["Julius Eastman","Julius Eastman, Vol. 1: Femenine","2021","Minimalism"]]},
  {id:"cl-chr", r:"classical", n:"Sacred choral", k:"christian", x:1010, y:110, to:["cl-core"], al:[
    ["The Tallis Scholars","Allegri: Miserere","1980","Choral"],
    ["Paul Hillier & Estonian Philharmonic Chamber Choir","Rachmaninoff: All-Night Vigil","2005","Choral"]]}
];
const TREE_WAITING = [
  ["Blondie","Blondie"],
  ["Al Green","Greatest Hits"],
  ["Post Malone","Hollywood's Bleeding"],
  ["Post Malone","beerbongs & bentleys"],
  ["Ed Sheeran","x"],
  ["Justin Bieber","Purpose"],
  ["Billie Eilish","dont smile at me"],
  ["Lewis Capaldi","Divinely Uninspired To A Hellish Extent"],
  ["Sam Smith","In the Lonely Hour"],
  ["XXXTENTACION","17"],
  ["Post Malone","Stoney"],
  ["Imagine Dragons","Evolve"],
  ["Justin Bieber","Justice"],
  ["Pop Smoke","Shoot for the Stars, Aim for the Moon"],
  ["Imagine Dragons","Night Visions"],
  ["Shawn Mendes","Illuminate"],
  ["Drake","More Life"],
  ["Ariana Grande","Dangerous Woman"],
  ["Ariana Grande","My Everything"],
  ["Bruno Mars","Unorthodox Jukebox"],
  ["Shawn Mendes","Shawn Mendes"],
  ["Juice WRLD","Legends Never Die"],
  ["Bad Bunny","EL ÚLTIMO TOUR DEL MUNDO"],
  ["Charlie Puth","Nine Track Mind"],
  ["Sia","This Is Acting"],
  ["Billie Eilish","Happier Than Ever"],
  ["Maroon 5","V"],
  ["Zara Larsson","So Good"],
  ["Khalid","American Teen"],
  ["Juice WRLD","Death Race for Love"],
  ["Maroon 5","Overexposed"],
  ["The Chainsmokers","Collage"],
  ["Drake","Certified Lover Boy"],
  ["Maroon 5","Red Pill Blues"],
  ["Anne-Marie","Speak Your Mind"],
  ["Travis Scott","UTOPIA"],
  ["Rauw Alejandro","VICE VERSA"],
  ["Lil Nas X","MONTERO"],
  ["John Travolta, Olivia Newton-John & Various Artists","Grease [OST]"],
  ["Various Artists","Dirty Dancing [OST]"],
  ["Céline Dion","Let's Talk About Love"],
  ["James Horner","Titanic [OST]"],
  ["Mariah Carey","Music Box"],
  ["Phil Collins","...But Seriously"],
  ["Britney Spears","Oops!... I Did It Again"],
  ["Guns N' Roses","Use Your Illusion II"],
  ["Michael Jackson","HIStory: Past, Present and Future, Book I"],
  ["Céline Dion","The Colour Of My Love"],
  ["Shania Twain","The Woman In Me"],
  ["Various Artists","Flashdance [OST]"],
  ["NSYNC","No Strings Attached"],
  ["U2","Rattle And Hum"]
];

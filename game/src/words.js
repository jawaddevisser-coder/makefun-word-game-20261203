// The game's own word list: plain English words of 3 to 8 letters, kept
// inside the game so it never needs the network. A word counts when it is
// in this list, whatever letters the rain has brought.
const WORD_TEXT = `
act add age ago aid aim air ale all and ant ape arc are arm art ash ask ate
bad bag ban bar bat bay bed bee beg bet bib bid big bin bit bow box boy bud
bug bun bus but buy cab can cap car cat cod cog cop cow cry cup cut dab dad
dam day den dew did die dig dim dip dog dot dry dub due dug ear eat eel egg
ego elk elm end era eve eye fan far fat fed fee few fig fin fir fit fix flu
fly fog for fun fur gag gap gas gem get gig gin got gum gun gut guy ham has
hat hay hen her hey hid him hip his hit hog hop hot how hub hue hug hut ice
ill ink inn ion jam jar jaw jet job jog joy jug jut keg ken key kid kin kit
lab lad lag lam lap law lay leg let lid lie lip lit log lot low mad man map
mar mat may men met mix mom mud mug nap net new nil nod nor not now nut oak
oar oat odd off oil old one opt orb ore our out owl own pad pal pan par pat
paw pay pea pen per pet pie pig pin pit pod pop pot pro pry pub pun pup put
rag ram ran rap rat raw ray red rib rid rig rim rip rob rod rot row rub rug
rum run rut sad sap saw say sea see set sew she shy sip sir sit six ski sky
sly sob sod son sow soy spa spy sub sun tab tad tag tan tap tar tea ten the
tie tin tip toe ton top tow toy try tub tug two use van vat vet via vow war
was wax way web wed wet who why win wit woe won yak yam yap yaw yes yet you
zip zoo
able acid aged also area army away baby back bake ball band bank bare bark
barn base bath beam bean bear beat beef been beer bell belt bend bent best
beta bias bike bill bind bird bite blow blue boat body boil bold bolt bond
bone book boom boot bore born boss both bowl bulk bull bump burn bush busy
butt buzz cage cake call calm came camp cane cape card care cart case cash
cast cave cell cent chap char chat chef chew chin chip chop cite city clad
clam clan clap claw clay clip club clue coal coat code coil coin cold colt
comb come cone cook cool cope copy cord core cork corn cost cozy crab crew
crib crop crow cube cult cure curl cute dare dark dart dash data date dawn
daze dead deal dear debt deck deed deem deep deer demo dent deny desk dial
dice died diet dime dine ding dirt dish dive dock doll dome done doom door
dose dove down drag draw drew drip drop drum duck dude dull dumb dump dune
dust duty each earl earn ease east easy echo edge edit else emit epic even
ever evil exam exit face fact fade fail fair fall fame fare farm fast fate
fear feat feed feel feet fell felt file fill film find fine fire firm fish
fist fizz flag flap flat flaw flea fled flee flex flip flow foam foil fold
folk fond font food fool foot ford fore fork form fort foul four free frog
from fuel full fund funk fury gain game gap gape garb gasp gate gave gaze
gear geek glee glow glue goal goat goes gold golf gone good gown grab gram
grand grape graph grasp grass gray great greed green greet grid grief grim
grin grip grit groom gross group grow grub grunt guard guess guest guide
guild guilt guitar habit hair half hall halt hand hang hard harm harp hash
hasty hate haul have hawk haze head heal heap hear heart heat heavy hedge
heel held hell helm help herb herd here hero hide high hike hill hint hip
hire hiss hit hitch hive hoard hobby hold hole holy home honest honey honor
hook hope horn horse host hotel hour house hover howl huge human humid humor
hunt hurry hurt hush hut
about above abuse actor acute adapt admit adopt adult after again agent agree
ahead alarm album alert alien align alike alive allow alone along aloud alpha
alter among ample amuse angel anger angle angry ankle apart apiece apple apply
apron area arena argue arise armor array arrow aside asset attic audio audit
avoid awake award aware awful bacon badge badly bagel bail bait bake balance
ballot bamboo banana bandage bank barber bare barn barracks barrel barrier
base basic basis basket bath battle bay beach beam bean bear beard beast beat
beauty become bed bedbug beef beer before begin behave behind being belief
bell below belt bench bend benefit berry beside best bet better beyond bible
bid big bill billion bind biology bird birth birthday bit bite bitter black
blade blame blank blast blaze bleed blend bless blind block blood blow blue
board boat body boil bold bolt bomb bond bone bonus book boost boot border
bore born borrow boss both bother bottle bottom bound bowl brain branch brave
bread break breath breeze brick bride brief bright bring broad broke bronze
broom brother brown brush bubble bucket budget bug build bulb bulk bullet
bunch burden burn burst bush busy butter button buyer cable cabin cage cake
call calm camera camp canal can cancel cancer candle candy cap capital captain
car carbon card care career carpet carry cart case cash cast castle cat catch
cattle cause cease ceiling cell center century chain chair chalk chamber chance
change chaos chapter charge chart chase cheap check cheese chef chest chief child
chip choice choose chop church circle citizen city civil claim class clean clear
clerk clever click client cliff climb clinic clock close cloth cloud club coach
coast coat code coffee coin cold collar collect college color column comb come
comedy comfort command comment common company compare compete complete complex
compose concern concert conclude conduct confirm congress connect consent consider
consist constant consult contact contain content contest context control cook
cool copy core corn correct cost cotton couch cough could count county couple
course court cover crack craft crash crazy cream create credit crew crime crisis
critic crop cross crowd crown crucial cruel cruise crush cry culture cup cure
curious current curtain curve custom cut cycle dad daily damage dance danger
dare dark data date daughter dawn day dead deal dear death debate debt decade
decide declare decline deep deer defeat defend define degree delay deliver
demand demo dense deny depart depend depth deputy derive describe desert design
desk despite detail detect develop device devote diagram dial diamond diary
die diet differ difficult dig digital dinner direct dirty disc discover discuss
disease dish dismiss display distance distinct ditch dive divide doctor dog doll
dollar domain door dose double doubt down dozen draft drag drain drama draw
dream dress drift drill drink drive drop drum dry duck due dull dump during
dust duty each eager eagle early earn earth ease east easy eat echo edge edit
educate effort egg eight either elbow elder elect elegant element elephant
elite else email embark emerge emotion emphasis empire employ empty enable
end enemy energy engage engine enjoy enough ensure enter entire entry equal
escape essay essential establish estate estimate ethics even evening event
every evidence evil exact exam examine example exceed except exchange excite
excuse executive exercise exhaust exhibit exist exit expand expect expense
expert explain explode export expose express extend extra extreme eye face
fact factor fail fair faith fall false family famous fancy far farm fashion
fast fat fate father fault favor fear feather feature federal fee feed feel
fellow fence fever few fiber fiction field fierce fight figure file fill film
final finance find fine finger finish fire firm first fish fit fitness fix
flag flame flash flat flavor flee fleet flesh flight float flood floor flour
flow flower fluent fluid fly focus fog fold folk follow food fool foot for
force forecast forest forget form formal former forth fortune forward found
frame free freedom freeze frequent fresh friend frog from front frost fruit
fuel full fun fund funny fur future gain game gap garden garlic gas gate gather
gaze gear gem gender gene general gentle genuine gesture get ghost giant gift
girl give glad glass global glory glove glow goal goat god gold golf good
govern grab grace grade grain grand grant grape graph grasp grass grave gray
great green greet grief grin grip grocery ground group grow growth guarantee
guard guess guest guide guilt guitar gun guy habit hair half hall hand handle
hang happen happy hard harm harvest hat hate have hazard head heal health hear
heart heat heavy heel height hello help hence herb here hero hey hidden high
hike hill hint hire his history hit hobby hold hole holiday holy home honest
honor hook hope horizon horn horse host hotel hour house how huge human humor
hunt hurry hurt husband ice idea ideal identify idle ignore ill image imagine
impact imply import impose improve inch income indeed index indoor infant info
injury inner input insect inside insist inspect inspire install instance instead
instrument insult intact intake integer intend intense interest internal into
invent invest invite involve iron island issue item itself jacket jazz jeans
jewel job join joint joke journal journey joy judge juice jump junior jury just
keen keep key kick kid kill kind king kiss kit kitchen knee knife knock know
lab label labor lack ladder lady lake lamp land language lap large laser last
late laugh law lawn layer lazy lead leaf league lean learn least leather leave
lecture left leg legal lemon lend length lens less lesson let letter level
liar liberal liberty library license lid life lift light like likely limb limit
line link lion lip liquid list listen little live load loan local locate lock
log logic lonely long look loose lord lose loss lost lot loud love low luck
lunch lung machine mad magic mail main major make male mall man manage manner
many map march margin marine mark market marriage marry mass master match mate
math matter may maybe mayor meal mean measure meat media meet member memory
mental mention menu mercy mere merit mess metal meter method middle might mild
mile milk mill mind mine minor minute mirror miss mission mistake mix mode model
modern modest moment money monitor month moon moral more morning most mother
motion motor mount mouse mouth move movie much multiple muscle museum music must
mutual my myself nail name narrow nation native natural nature near neat neck
need needle negative neglect neighbor neither nerve nest net network neutral
never new news next nice night no noble noise none noon nor north nose note
nothing notice notion novel now nuclear number nurse nut object obtain obvious
occasion ocean odd of off offer office often oh oil old on once one only onto
open operate opinion oppose option or orange order organ origin other our out
outer output outside oven over own owner pace pack page pain paint pair palace
pale panel paper parent park part party pass past path patient pattern pause pay
peace peach peak peanut pen pencil people pepper per perfect perform perhaps period
person pet phase phone photo phrase physical piano pick picture piece pig pilot
pin pink pipe pitch pity place plain plan plane planet plant plastic plate play
pleasant please plenty plot plus pocket poem poet point police policy polite pool
poor pop popular pork port pose position positive possess possible post pot potato
pound pour powder power praise pray precise predict prefer prepare present press
pretty prevent price pride priest prime prince print prior prison private prize
probable problem process produce product profile profit program progress project
promise prompt proof proper property propose protect proud prove provide public
pull pulse pump punch pupil pure purpose pursue push put quality quarter queen
question quick quiet quit quite rabbit race radio rail rain raise range rank rapid
rare rate rather raw reach read ready real reason recall receive recent recipe
recognize record red reduce refer reflect refuse regard region regret regular
relate release relief rely remain remark remind remote remove rent repair repeat
replace reply report represent require rescue research reserve resist resolve
resource respect respond rest result return reveal revenue review reward rice rich
ride right ring rise risk river road roam rock role roll roof room root rope rose
rough round route row royal rub rude rug rule run rural rush sad safe sail salad
sale salt same sample sand save say scale scan scare scene school science scope
score scout scrap scream screen sea search season seat second secret section
secure see seed seek seem segment seize select self sell send senior sense
sentence separate series serious serve session set settle seven several severe
shade shadow shake shall shame shape share sharp she sheep sheet shelf shell shift
shine ship shirt shock shoe shoot shop shore short shot should shoulder shout show
shower shut shy sick side sigh sight sign signal silent silk silly silver similar
simple since sing single sink sir sister sit site six size skill skin skirt sky
sleep slice slide slight slim slip slope slow small smart smell smile smoke smooth
snack snake snap snow so soap social sock soft soil solar sold sole solid solve
some son song soon sorry sort soul sound soup source south space spare speak
special speed spell spend sphere spin spirit split spoke sport spot spread spring
square stable staff stage stain stair stand star start state station stay steady
steak steal steam steel steep stem step stick still sting stir stock stomach stone
stop store storm story stove straight strange strap straw stream street stress
stretch strict strike string strip stroke strong struggle student studio study
stuff style subject submit success such sudden suffer sugar suggest suit sum summer
sun super supply support suppose sure surface surprise surround survey survive
sweet swim swing switch symbol system table tackle tail take tale talk tall tank
tap tape target task taste tax tea teach team tear technical tell tend tennis tent
term test text than thank that the their them theme then theory there these they
thick thin thing think third this thorough those though thought thousand three
throat through throw thumb thus ticket tide tie tight time tin tiny tip tire title
to today toe together toilet tomato tomorrow ton tone tongue tonight too tool tooth
top topic total touch tough tour toward tower town toy trace track trade train
transfer transform transit translate travel tray treat tree trend trial tribe
trick trip troop true trust truth try tube tune tunnel turn twelve twenty twice
twin type typical ugly ultimate unable uncle under union unit united universe
unless until up upon upper upset urban urge use used useful usual vacation vague
valid valley value van various vary vast vegetable vehicle vendor venture verbal
verify version very vessel veteran via victim video view village vine violent
virtual virus visible vision visit visual vital voice volume vote wage wait wake
walk wall want war warm warn wash waste watch water wave way we weak wealth weapon
wear weather web wedding week weird welcome well west wet what wheel when where
which while white who whole whose why wide wife wild will win wind window wine
wing winter wipe wire wise wish with within without witness wolf woman wonder
wood wool word work world worry worth would wound wrap write writer wrong yard
year yellow yes yet yield you young your youth zero zone
`;

export const WORD_LIST = WORD_TEXT.split(/\s+/).filter((word) => word.length >= 3);
export const WORD_SET = new Set(WORD_LIST);

/** True when `word` (any case) is a word the game accepts. */
export function isWord(word) {
  return word.length >= 3 && WORD_SET.has(word.toLowerCase());
}

/** All the words, longest first, for the screenshot autopilot. */
export const WORDS_BY_LENGTH = [...WORD_LIST].sort((a, b) => b.length - a.length || (a < b ? -1 : 1));

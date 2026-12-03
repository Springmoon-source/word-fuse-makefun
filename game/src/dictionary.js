// dictionary.js — the WORD FUSE word bank: a hand-picked set of common
// English words (3 to 8 letters) the fuse accepts, plus letter charge
// values. A curated bank keeps every detonation fair and readable: if a
// word is not in here, the game says so instead of guessing.

export const LETTER_VALUE = {
  A: 1, B: 3, C: 3, D: 2, E: 1, F: 4, G: 2, H: 4, I: 1, J: 8, K: 5,
  L: 1, M: 3, N: 1, O: 1, P: 3, Q: 10, R: 1, S: 1, T: 1, U: 1, V: 4,
  W: 4, X: 8, Y: 4, Z: 8,
};

const BANK = `
wire spark light fuse volt voltage current charge circuit magnet thunder
buzzer power energy static amber copper silver golden iron steel metal
cable switch socket plug lamp bulb glow flame ember blaze flare torch
storm cloud rain snow wind wave tide ocean river lake pond stream brook
stone rock cliff cave hill vale meadow forest grove leaf branch root
seed bloom petal garden orchard apple berry grape lemon melon peach pear
plum fig date olive wheat corn rice oat bean pea carrot potato onion
garlic pepper salt sugar honey milk cheese butter bread cake pie soup
salad pasta pizza burger taco sushi noodle bacon egg ham beef pork lamb
chicken duck goose fish crab shrimp squid whale shark dolphin seal otter
beaver rabbit mouse rat cat dog fox wolf bear lion tiger zebra giraffe
monkey donkey horse cow pig sheep goat deer moose bison camel llama alpaca
frog toad snake lizard turtle spider beetle ant bee wasp moth butterfly
eagle owl hawk crow raven robin sparrow finch heron crane stork penguin
apple apricot avocado banana cherry coconut kiwi mango papaya passion
house home room door window wall roof floor stair hall kitchen bath bed
chair table desk shelf couch lamp rug curtain mirror clock watch phone
computer keyboard screen mouse printer camera radio speaker guitar piano
violin trumpet drum flute harp banjo cello horn bell whistle song music
dance party parade circus magic wizard dragon knight castle tower bridge
village town city harbor market temple palace museum library school park
garden plaza street avenue corner alley tunnel subway train bus tram taxi
truck van bike boat ship ferry plane rocket comet planet star moon sun
earth mars venus jupiter saturn galaxy nebula orbit lunar solar eclipse
spring summer autumn winter season morning evening night dawn dusk noon
today tomorrow yesterday week month year hour minute second moment time
happy joyful merry glad cheer bright sunny golden silver crystal velvet
gentle tender quiet silent calm peaceful brave bold swift quick rapid
slow steady strong sturdy solid hollow empty full heavy light dark pale
vivid lucid clear plain simple fancy rustic modern ancient antique royal
magic mystic cosmic atomic electric magnetic thermal solar lunar tidal
run walk jump hop skip leap dash race chase climb crawl swim dive surf
fly soar glide float drift sail row paddle drive ride roll slide spin
twirl shake wiggle bounce stretch bend twist turn flip swing sway rock
push pull lift carry drag throw catch kick hit punch slap tap pat rub
scrub wash rinse soak dry wipe sweep mop dust polish shine glow gleam
cook bake fry boil steam roast grill toast melt freeze chill heat warm
eat drink sip gulp chew bite taste smell sniff listen hear shout whisper
sing hum chant laugh smile grin giggle cry sigh yawn sleep dream wake
read write draw paint sketch color print type spell count solve puzzle
build make craft shape carve mold weave knit sew stitch patch mend fix
break crack snap tear rip cut slice chop dice peel grate mix stir pour
open close lock unlock knock ring buzz beep click clack thud bang pop
fizz hiss sizzle crackle rumble thunder lightning rainbow aurora meteor
anchor beacon compass lantern candle mirror prism lens crystal diamond
ruby emerald sapphire topaz opal pearl coral amber ivory jade quartz
copper bronze brass nickel chrome cobalt zinc tin lead mercury sulfur
carbon oxygen hydrogen nitrogen helium neon argon plasma vapor liquid
solid gas frost ice snow hail sleet mist fog dew steam smoke ash dust
sand gravel pebble boulder canyon gorge valley plateau desert oasis dune
island peninsula coast shore beach cliff reef lagoon bay gulf strait
forest jungle savanna tundra glacier volcano crater lava magma ashfall
river delta flood drought monsoon cyclone tornado hurricane blizzard
breeze gust gale zephyr tempest squall shower drizzle downpour deluge
meadow prairie steppe heath moor marsh swamp bog fen wetland estuary
orchard vineyard pasture barn stable corral fence gate hedge ditch lane
path trail road highway freeway bridge tunnel viaduct aqueduct dam lock
mill factory workshop studio office clinic pharmacy bakery butcher deli
cafe diner bistro tavern inn hotel motel hostel cabin cottage villa
mansion palace castle fortress citadel bastion rampart moat drawbridge
king queen prince princess duke duchess baron knight squire herald jester
wizard witch warlock druid bard minstrel poet painter sculptor actor
singer dancer drummer fiddler piper harpist organist pianist cellist
teacher student scholar mentor pupil tutor coach referee umpire captain
sailor pirate captain admiral general colonel major sergeant private
doctor nurse surgeon dentist therapist pharmacist chemist biologist
farmer baker butcher tailor cobbler blacksmith carpenter mason plumber
painter plumber electrician mechanic engineer architect designer artist
writer editor publisher printer binder bookseller librarian archivist
hunter fisher trapper ranger warden shepherd goatherd cowherd drover
merchant trader peddler hawker vendor grocer florist jeweler goldsmith
silver smith cooper wheelwright miller brewer vintner distiller tanner
weaver dyer spinner carder fuller shearer glover hatter milliner
word letter vowel consonant syllable phrase sentence clause grammar
poem verse rhyme meter stanza sonnet ballad ode hymn psalm chant anthem
story tale fable legend myth saga epic novel chapter plot hero villain
quest journey voyage odyssey pilgrimage expedition adventure treasure
map chart atlas globe compass sextant telescope microscope periscope
camera lens shutter aperture exposure portrait landscape snapshot album
canvas easel palette pigment brush stroke sketch doodle mural fresco
mosaic tapestry embroidery quilting knitting crochet weaving pottery
sculpture statue bust relief carving engraving etching lithograph print
theater opera ballet concert recital symphony orchestra choir chorus
solo duet trio quartet quintet ensemble band combo troupe cast crew
stage curtain backdrop spotlight footlight balcony gallery mezzanine
ticket program poster marquee lobby foyer aisle seat row box loge
circus carnival fair festival parade pageant masquerade ball gala fete
picnic barbecue banquet feast dinner lunch breakfast brunch supper snack
dessert pudding custard mousse souffle trifle tiramisu baklava strudel
pancake waffle muffin croissant brioche baguette pretzel bagel crumpet
biscuit cookie cracker wafer gingerbread shortbread macaroon meringue
caramel toffee fudge nougat marzipan praline ganache fondant icing glaze
vanilla cinnamon nutmeg ginger clove cardamom saffron turmeric paprika
cumin coriander basil oregano thyme rosemary sage mint parsley dill
chive tarragon marjoram bayleaf fennel anise caraway poppy sesame
almond walnut pecan cashew hazelnut chestnut pistachio macadamia peanut
raisin currant sultana prune apricot fig date olive caper pickle relish
mustard ketchup mayonnaise vinegar dressing marinade sauce gravy broth
stock bouillon consomme bisque chowder gumbo jambalaya paella risotto
couscous quinoa bulgur farro barley millet sorghum buckwheat rye spelt
oatmeal porridge granola muesli cereal toast bagel muffin scone biscuit
anchor anvil arrow atlas attic avenue awake aware awful axiom azure
bacon badge bagel bail bait bake bald ball band bank bare bark barn
base bash bask bath bats bead beak beam bean bear beat beef beep beer
bell belt bend bent berry berth beset best bets bias bibs bid big bill
bind bird bite black blade blame blank blast blaze bleed blend bless
blind blink bliss block blond blood bloom blot blow blue blur blush board
boast boat boil bold bolt bomb bond bone book boot bore born boss both
bowl brain brand brass brave bread break brick bride brief bright bring
brink brisk broad broil broke brook broom broth brown brush bubble buck
budge buff bug build bulb bulk bull bump bunch bunt buoy burden burn
burst bush busy butter button buyer buzz cabin cable cage cake calf call
calm came camp cane cape card care carp cart case cash cast cat catch
cause cave cease cedar cell cent chain chair chalk champ chance chant
chaos chap char charge charm chart chase chat cheap check cheek cheer
chess chest chew chick chief child chill chime chin chip chirp chisel
choice choir choke chop chord chore chorus chose chuck chunk churn cider
cigar cinch circle circus cistern cite city civic civil claim clamp clang
clap clash clasp class claw clay clean clear cleat cleft clerk clever
click cliff climb clinch cling clinic clink clip cloak clock clog close
cloth cloud clove club clue clump clung coach coast coat cobra code coil
coin cold colt comb come comic comma common compact company compare compel
concert conduct confer confess confide confirm conflict confuse congress
connect consent consist console contact contain content contest context
control convert cook cool cope copy coral cord core cork corn corner
correct corrupt corset cosmic cost cotton couch cough could count county
couple course court cousin cover covet coyote crack craft cramp crane
crank crash crater crave crawl craze creak cream creek creep crest crew
crib cricket crime crisp critic crop cross crouch crowd crown crude cruel
cruise crumb crunch crush crust crystal cub cue cuff cull cult cup curb
cure curl curry curse curve cushion custom cut cycle dab dad daily dairy
daisy dale dam damp dance dandy dare dark darn dart dash data date dawn
daze dead deaf deal dean dear death debt debug decay deck deed deep deer
defend define deform defy degree delay delete delight deliver delta delve
demand demise demote dense dent deny depart depend deposit deprive depth
deputy derive descend desert design desire desk detach detail detect deter
detour develop device devote devour dew dial diamond diary dice dictate
die diet differ digest digit dignity dilute dim dine ding dip dire dirt
disc dish disk dismiss display distance ditch dive divide dizzy dock
doctor dodge dog doll domain donate donor doom door dose dot double doubt
dove down dozen draft drag drain drama drank drape draw dread dream dress
drift drill drink drip drive drone drool droop drop dross drove drown
drudge drug drum drunk dry dual duck duct dude duel duet dug dull dumb
dump dune dusk dust dutch duty dwarf dwell dwindle dye dynamic eager eagle
ear early earn earth ease east easy eat echo ecology edge edit eel eerie
effort egg eight either elbow elder elect elegant element elephant elevate
elite else email embark embed ember emerge emit employ empty enable enact
enchant enclose encode encore end endless endorse endure enemy energy
enforce engage engine english enhance enjoy enlarge enlist enrich enroll
ensure enter entire entry envoy epic epoch equal equip erase erect errand
error erupt escape escort essay estate esteem ethics evade even event
every evict evoke evolve exact exam example exceed excel except excess
exchange excite excuse execute exempt exercise exile exist exit exotic
expand expect expense expert explain explode export expose express extend
extra eye fabric face facet fact fade faint fair faith fake fall false
fame family famine famous fancy fang far fare farm fast fate father
fathom fault favor feast feather feature february federal fee feed feel
feign fell fellow female fence fern ferry fertile festival fetch fever
few fiber fiction field fierce fiery fifth fight figure file fill film
filter final finance find fine finger finish finite fire firm first fiscal
fish fist fit fitness fix flag flake flame flank flare flash flat flavor
flaw flea fled flee fleet flesh flex flick flight fling flint flip flirt
float flock flood floor flora floss flour flow fluent fluff fluid fluke
flung flush flute flutter fly foam focal focus fog foil fold folk follow
fond food fool foot forage forbid force ford forecast foreign forest forge
forget fork form formal former fort fortune forum forward fossil foster
foul found fountain fox fraction fragile frame frank fraud fray freak
free freeze frequent fresh fret friction friend fringe frisk fritz frock
frog frolic from front frost frown frozen fruit fudge fuel fulfill full
fumble fume fun fund fungi funk funnel funny fur furl furnace furrow
further fury fuse fusion fuss future fuzzy gadget gain galaxy gale gall
gallon gallop game gap garage garbage garden garlic garment garnet garrison
garter gas gash gasp gate gather gauge gaunt gauze gave gaze gear gecko
gem gender gene genius genre gentle genuine germ gesture ghost giant gift
giggle gild gill gilt ginger giraffe girdle girl gist give glad glance
glare glass glaze gleam glean glide glimpse glint glisten glitch gloat
globe gloom glory glove glow glue glyph gnaw goad goal goat goblet god
gold golf gone gong good goose gorge gorilla gospel gossip gouge gourd
govern gown grab grace grade grain grand grant grape graph grasp grass
grate grave gravy graze great greed green greet grid grief grill grim
grin grind grip grit groan grocer groom groove gross ground group grove
growl grown grub grudge grunt guard guess guest guide guild guilt guitar
gulf gull gulp gum gun gust gut gutter guy guzzle gym habit hail hair
half hall halo halt halve ham hammer hamper hand handle hang happen happy
harbor hard harm harness harsh harvest haste hasty hatch hate haul haunt
have havoc hawk hazard haze hazy head heal health heap hear heart hearth
heat heave heavy hedge heel heft height heir held hell hello helmet help
hem hemp hen herb herd here hero heron herring hesitate hew hex hey hick
hidden hide high hike hill hilt hind hinge hint hip hire hiss history
hit hitch hive hoard hoarse hoax hobby hockey hoe hog hoist hold hole
hollow holy home hone honey honor hood hoof hook hoop hop hope horn
horror horse hose host hotel hound hour house hove hover howl hub huddle
hue hug huge hull hum humble humid humor hump hunch hunger hunt hurdle
hurl hurry hurt husband hush husk hustle hut hybrid hymn hype ice icon
icy idea ideal idle idol igloo ignore ill image imitate immense immune
impact impart impel import impose impress improve impulse inch income
index indoor inert infancy infect infer inform inhale inherit initial
inject injury ink inlet inner input insect inside insist inspect inspire
install instant instead insult intact intake integer intend intense interact
interest interim intern interpret interrupt interval invent invest invite
invoke involve iron island issue item ivory jacket jaguar jail jam jar
jargon jazz jealous jeans jelly jewel jigsaw job join joint joke jolly
jolt journal journey joy judge juice jumble jump jungle junior junk just
kangaroo keen keep keg kennel kernel kettle key kick kid kidney kind
king kingdom kiss kit kitchen kite kitten knee kneel knew knife knock
knot know koala label labor lace lack ladder lady lagoon lake lamb lamp
lance land lane language lantern lap large lark laser lash last latch
late laugh launch laundry lava law lawn lawsuit layer lazy lead leaf
league lean learn lease leash least leather leave lecture ledge leek leer
left leg legal legend leisure lemon lend length lens lent leopard lesson
let letter level lever levy liar liberty library license lick lid life
lift light like lilac limb lime limit limp line linen linger link lion
lip liquid list listen litany literal little live liver lizard llama load
loaf loan lobster local locate lock lodge loft log logic lonely long look
loom loop loose loot lord lore lose loss lot loud lounge love low loyal
luck luggage lumber lunar lunch lung lure lurk lush lute luxury lyric
machine mad magic magnet maid mail main major make male mall malt mammal
man manage mane mango mania manner manor mansion mantle manual maple
marble march margin marine mark market marriage marrow marsh marvel mask
mass mast match mate math matter mature maximum may maze meadow meal mean
measure meat mechanic medal media medium meet melody melon melt member
memory menace mend mental mention mentor menu mercy mere merge merit merry
mesh mess metal meter method metro mew mica mice micro middle might mild
mile milk mill mimic mince mind mine mineral mingle mini minor mint minus
miracle mirror mirth misery miss mist mite mix moan moat mobile mock
mode model modern modest modify module moist molar mold mole moment monarch
money monitor monk monkey monster month mood moon moor mop moral more
morning moss most motel moth mother motion motor motto mound mount mouse
mouth move movie mow much mud muffin mug mule mulch mull multiply mumble
mural murmur muscle museum mush music must mute mutter muzzle myrrh myth
nab nail naive name napkin narrow nasty nation native nature navy near
neat neck need needle negate neglect neighbor neither neon nephew nerve
nest net neutral never new next nice niche nick niece night noble nod
noise nomad none noodle noon nor normal north nose notable note nothing
notice notion novel now nozzle nuance nuclear nudge nuisance numb nurse
nut oak oath obey object oblige obscure observe obtain obvious occasion
ocean octopus odd odor off offer office often oil old olive olympic omit
once one onion only onset open opera opinion oppose optic option oral
orbit orchard order organ origin other otter ouch ought ounce our out
outcome outer outfit outlaw outlet outline output outrage outside oven
over own owner oxide oyster pace pack pact pad paddle page pail pain
paint pair palace pale palm panda panel panic pant paper parade parcel
pardon parent park parlor parrot parsley part partner party pass past
paste pastry patch path patio patrol pattern pause pave paw pay peace
peach peak peanut pear pearl peasant pebble peck pedal peek peel peer
peg pelican pen penalty pencil penguin penny pension people pepper perch
perfect perform perfume perhaps period perk permit person pest pet petal
phase phone photo phrase piano pick picnic picture pie piece pier piety
pig pigeon pile pill pilot pin pinch pine pink pint pioneer pipe pirate
pistol pitch pivot pizza place plaid plain plan plane planet plank plant
plasma plate plateau play plaza plea plead pleasant please pleat pledge
plenty pliers plight plod plot plow ploy pluck plug plum plume plump
plunge plural plus plush ply poem poet poetry point poise polar pole
police policy polish polite pollen polo pond ponder pony pool poor pop
popular pore pork port pose position possess post potato potent potion
pouch pound pour pout powder power praise prance prank pray preach precede
precise predict prefer premise premium prepare present preserve president
press pressure pretend pretty prevent price pride priest prime prince
print prior prison private prize probe problem proceed process produce
profess profit program project promise prompt proof proper prose prosper
protect proud prove provide prowl prune psalm public puddle puff pull
pulp pulse pump punch pupil puppy purchase pure purge purity purple
purpose purse push put puzzle pyramid quack quail quake qualify quality
quarry quarter quartz quash quay queen query quest question quick quiet
quilt quit quota quote rabbit raccoon race rack radar radio raft rage
raid rail rain raise rake rally ram ramp ranch random range rank rant
rapid rare rash rasp rate rather ratio rattle raven raw ray reach react
read ready real realm reap rear reason rebel recall receive recent recess
recipe reckon reclaim record recycle reduce reef reel refer refine reform
refrain refresh refuge refuse regard region register regret regular reign
rein reject rejoice relax relay release relief rely remain remark remedy
remember remind remote remove render renew rent repair repeal repeat repel
replace reply report repose request require rescue resemble reserve reside
resist resolve resort resource respect respond rest restore restrict
result resume retain retire return reunion reveal revenue review revise
revive reward rhyme rib ribbon rice rich rid ride ridge rifle right
rigid rigor rim rind ring rinse riot ripe ripple rise risk rival river
rivet road roam roar roast robe robin robust rock rocket rod rodeo rogue
role roll roof rookie room root rope rose roster rosy rotate rotten rough
round route rove row royal rub rude rue rug ruin rule rumble rumor run
rung rural rush rust ruthless rut rye sable sack sacred saddle safe saga
sage sail saint salad salary sale salmon salon salt salute salvage same
sample sanction sand sane sap sash satin sauce sauna savage save savor
saw say scale scan scar scare scarf scatter scene scent scheme scholar
school science scissors scold scoop scope scorch score scorn scout scowl
scramble scrap scrape scratch scrawl scream screen screw scribble script
scroll scrub sculpt sea seal search season seat second secret section
secure seed seek seem segment seize select self sell semester senate send
senior sense sentence separate sequel series serious sermon serve session
set settle seven severe sew shade shadow shaft shake shallow shame shape
share shark sharp shave she shed sheep sheer sheet shelf shell sheriff
shield shift shine ship shiver shock shoe shoot shop shore short shout
shove show shower shred shrewd shriek shrill shrimp shrine shrink shroud
shrub shrug shuffle shun shut shy sibling sick side sieve sigh sight
sign signal silence silk silly silver similar simple since sing single
sink sip sir sister site six size skate sketch ski skill skin skirt
skull sky slab slack slam slant slap slash slate slave sled sleep sleet
slice slick slide slight slim sling slink slip slit slogan slope slot
slow slug slumber slump slung slunk slur slush sly smack small smart
smash smear smell smile smirk smite smith smock smoke smooth smother
smudge smug snack snail snake snap snare snarl snatch sneak sneer sneeze
sniff snip snipe snore snort snout snow snub snug soak soap soar sob
soccer social sock soda sofa soft soggy soil solar soldier sole solid
solo solve some son song soon soot soothe sore sorry sort soul sound
soup sour source south space spade span spare spark spawn speak spear
special species speed spell spend sphere spice spider spike spill spin
spine spiral spirit spit spite splash splat splay spleen splendor splice
split spoil spoke sponge spoon sport spot spouse spout sprain sprawl
spray spread spring spruce spun spur spy squad square squash squat squeak
squeal squeeze squelch squib squid squint squirm squirt stab stack staff
stage stain stair stake stale stalk stall stamp stand star stare stark
start state static station statue status stay steady steak steal steam
steel steep steer stem step stereo stern stew stick stiff still sting
stink stint stir stitch stock stoic stoke stole stomp stone stood stool
stoop stop store stork storm story stout stove stow straddle straight
strain strand strap straw stray streak stream street stress stretch
strict stride strife strike string strip strive stroke stroll strong
structure struggle strum strut stub stuck stud study stuff stumble stump
stun stunt sturdy style suave subject submit suburb succeed such suck
sudden suffer sugar suggest suit suite sulk sullen sultry sum summary
summer summit summon sun sunday sunny sunset super supper supply supreme
sure surf surge surprise surround survey survive suspect sustain swallow
swamp swan swap swarm sway swear sweat sweep sweet swell swept swift
swim swing swipe swirl switch swivel swollen swoon swoop sword swore
symbol symptom syrup system table tackle tactic tag tail taint take tale
talent talk tall talon tame tan tango tank tap tape taper target tariff
tarnish tart task taste tasty tattoo taunt taut tavern tax taxi teach
team tear tease technical tedious teem teen teeter telegraph telephone
telescope tell temper temple tempo tempt ten tenant tend tennis tenor
tense tent tenth term terrace terrain terrible terror test text than
thank that thaw theater their theme theory therapy there thermal thick
thief thigh thin thing think third thirst thistle thorn thorough those
though thought thousand thread threat three thresh threw thrift thrill
thrive throat throne throng throttle through throw thrust thud thumb
thump thunder thus thwart ticket tidal tide tidy tie tiger tight tile
till tilt timber time timid tin tinge tingle tint tiny tip tire tissue
title toast tobacco today toe toffee together toilet token told toll
tomato tomb tone tongue tonic tonight too tool tooth top topic torch
torn tornado torpedo torrent tortoise toss total touch tough tour tow
towel tower town toxic toy trace track trade traffic tragic trail train
trait tramp trance transfer transform transit translate transmit transport
trap trash travel tray tread treasure treat treaty trek tremble trench
trend trial tribe trick trident trifle trigger trim trio trip trite
triumph troop trophy tropic trot trouble troupe trout truce truck true
truffle trumpet trunk trust truth try tube tuck tuft tug tuition tulip
tumble tuna tune tunnel turkey turn turtle tutor tuxedo tweed tweezers
twelve twenty twice twig twin twine twinkle twirl twist two type typhoon
typical tyrant ugly ulcer ultimate umbrella unable unaware uncle uncover
under undo unfair unfold unhappy uniform union unique unit unite universe
unknown unlock until unusual update upgrade uphold upon upper upset urban
urge usage use used useful user usual utensil utmost utter vacant vacuum
vague vain vale valid valley valve van vanish vapor variety various
vary vase vast vault veal vector veer vegetable vehicle veil vein velvet
vendor venture venue verb verdict verge verify verse version versus very
vessel vest veteran veto vex via vial vibrant vice victim victory video
view vigil vigor villa village vine vintage vinyl viola violin virtual
virus visa visible vision visit visual vital vivid vocal vogue voice
void volcano volley volt volume volunteer vomit vote vouch vow voyage
vulgar wade wafer wage wagon wail waist wait wake walk wall walnut waltz
wand wander want war ward ware warm warn warp warrant wash wasp waste
watch water wave waver wax way weak wealth weapon wear weary weave web
wed wedge weed week weep weigh weird welcome weld welfare well west wet
whale wharf what wheat wheel when where which whiff while whim whine
whip whirl whisk whisper whistle white whittle who whole whom whose why
wick wide widen widow width wield wife wild will wilt win wind window
wine wing wink winner winter wipe wire wisdom wise wish wisp wit witch
with withdraw wither within without witness witty wizard wobble wolf
woman wonder wood wool word work world worry worse worship worth would
wound woven wrap wrath wreath wreck wrench wrestle wriggle wring wrinkle
wrist write wrong wrote wrung yacht yam yard yarn yawn year yeast yell
yellow yield yoga yoke yolk yonder young youth zebra zenith zero zest
zigzag zinc zip zone zoom
`;

export const WORDS = [...new Set(BANK.trim().split(/\s+/).map((w) => w.toUpperCase()))]
  .filter((w) => w.length >= 3 && w.length <= 8)
  .sort();

export const WORD_SET = new Set(WORDS);

/** Every prefix of every bank word, for live "can this trace still spell
 *  something" highlighting while the player traces. */
export const PREFIX_SET = (() => {
  const prefixes = new Set();
  for (const word of WORDS) {
    for (let i = 1; i < word.length; i++) prefixes.add(word.slice(0, i));
  }
  return prefixes;
})();

/** Charge a word banks when detonated: letter values scaled by length,
 *  so a long word is worth far more than two short ones. */
export function wordCharge(word) {
  let sum = 0;
  for (const letter of word) sum += LETTER_VALUE[letter] || 1;
  return sum * word.length;
}

/** True when `text` is a bank word the player has not detonated yet. */
export function isPlayableWord(text, usedWords) {
  return text.length >= 3 && WORD_SET.has(text) && !usedWords.has(text);
}

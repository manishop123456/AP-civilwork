// Everything the client may want to edit lives here.

// The only enquiry channel.
export const EMAIL = 'apcivilwork@gmail.com';
// Web3Forms access key made with the address above at web3forms.com.
// While this is empty, the form opens the visitor's own email app instead.
export const FORM_KEY = '';
// The spelling to confirm: Kumawat (client brief) or Kumavat (GST certificate). Change it here only.
export const FOUNDER = 'Amar Singh Kumawat';
// Left empty until the client says to show them. Fill one in and it appears on the site.
export const PHONE = '';
export const GSTIN = '';
export const HOURS = '';
// Marble on the 3D logo: 'makrana' (white, as in the client's logo) or 'portoro' (black with gold veins).
// The light themes always use the dark stone, as white would disappear into the page.
export const LOGO_STONE = 'makrana';

// Completed projects: id (photo is img/<id>.jpg), name, developer, area, stop on the line
export const PROJECTS = [
["evara", "Evara", "Kolte Patil Developers", "Borivali West", "Borivali"],
["savana", "Savana", "Viceroy Properties", "Kandivali", "Kandivali"],
["anmol", "Anmol Fortune", "The Wadhwa Group", "Goregaon West", "Goregaon"],
["verve", "Verve", "Kolte Patil Developers", "Goregaon West", "Goregaon"],
["karmvir", "Karmvir Group project", "Karmvir Group", "Goregaon East", "Goregaon"],
["suntecity", "Sunteck City", "Sunteck Realty", "Ram Mandir", "Ram Mandir"],
["patelmum", "Patel Engineering office", "Patel Engineering", "Jogeshwari", "Jogeshwari"],
["rna", "RNA, Milat Nagar", "RNA Builders", "Andheri West", "Andheri"],
["luma", "Luma", "Dynamix Group", "Andheri East", "Andheri"],
["omnivash", "Om Nivash", "The Wadhwa Group", "Juhu", "Juhu"],
["woodstock", "Woodstock Gardens", "Woodstock Group", "Juhu", "Juhu"],
["ibsnor", "Ibsnor", "Radius Developers", "Santacruz West", "Santacruz"],
["alora", "Alora", "Kolte Patil Developers", "Santacruz East", "Santacruz"],
["tagore", "96 Tagore", "Notandas Realty", "Santacruz", "Santacruz"],
["vashu", "Vashu Kamal", "The Wadhwa Group", "Bandra West", "Bandra"],
["casapali", "Casa Pali", "Notandas Realty", "Bandra West", "Bandra"],
["bkc28", "BKC 28", "Shapoorji Pallonji Group", "Bandra East", "Bandra"],
["onebkc", "One BKC", "Radius Developers", "BKC", "BKC"],
["capital", "The Capital", "The Wadhwa Group", "BKC", "BKC"],
["signature", "Signature Island", "Sunteck Realty", "BKC", "BKC"],
["zinnia", "Zinnia CHS", "Prince Care Realty", "Mahim West", "Mahim"],
["south25", "25 South", "", "Prabhadevi", "Prabhadevi"],
["ncp", "NCP", "Lodha Developers", "Wadala", "Wadala"],
["silverarch", "Silver Arch", "", "Nepean Sea Road", "Nepean Sea Road"],
["patelchambers", "Patel Chambers", "Patel Engineering", "Fort", "Fort"],
["reliance", "Reliance Guest House", "Reliance Industries", "Nagothane", "Beyond Mumbai"],
["lnt", "L&T Knowledge City", "Larsen & Toubro", "Vadodara, Gujarat", "Beyond Mumbai"],
["patelhyd", "Patel Engineering office", "Patel Engineering", "Hyderabad", "Beyond Mumbai"],
["seamount", "Sea Mount", "Lodha Developers", "", "Other sites"],
["imperial", "Imperial Heights", "Radius Developers", "", "Other sites"],
["somaiya", "Somaiya Hostel", "Mehta Jaising Builders", "", "Other sites"]];
// Projects whose only photos carry a property-portal watermark. Their row shows a marble name tile instead.
// When a clean photo arrives, save it as img/<id>.jpg and take the id out of this list.
export const NO_PHOTO = ["alora", "zinnia", "ibsnor"];
// The ten projects in the 3D hall
export const HALL = ["tagore", "ncp", "suntecity", "verve", "evara", "luma", "savana", "south25", "casapali", "signature"];
// More photos of one project, shown when its row is opened: img/<id>/<n>.webp and a small <n>-s.webp
export const GALLERY = {tagore: [
'Stone-faced columns and planters at the entrance',
'Boundary wall with the building name',
'Lobby with the reception wall and marble floor',
'Reception wall and lit display niche',
'Drop-off court with banded stone paving',
'Column with a cut diamond pattern']};

// Projects under execution. While this list is empty the section and its menu entry stay hidden.
// Add one like this, with the photo saved as img/ongoing/<photo>:
// {name: 'Project name', developer: 'Developer', location: 'Area, city', photo: 'file.jpg'},
export const ONGOING = [];

// Partners in the client's order. s = logo width as a % of its tile, set so all logos look equal in size.
// tile = tile colour for logos supplied in white or on their own colour. No logo = the name is set in type.
export const CLIENTS = [
{name:"Lodha Developers Limited",tier:"best",logo:"lodha-developers-limited",w:640,h:101,s:76,tile:"#0d0d0d"},
{name:"The Wadhwa Group",tier:"best",logo:"the-wadhwa-group",w:290,h:46,s:76},
{name:"Notandas Realty",tier:"best",logo:"notandas-realty",w:500,h:205,s:53},
{name:"Viceroy Properties LLP",tier:"best",logo:"viceroy-properties-llp",w:613,h:138,s:72},
{name:"Reliance Industries Ltd.",tier:"best",logo:"reliance-industries-ltd",w:640,h:444,s:41},
{name:"Shapoorji Pallonji Group",tier:"better",logo:"shapoorji-pallonji-group",w:264,h:148,s:46},
{name:"Kolte Patil Developers",tier:"better",logo:"kolte-patil-developers",w:115,h:111,s:35},
{name:"MJ Shah Group",tier:"better",logo:"mj-shah-group",w:408,h:158,s:55},
{name:"M S Realty Developers",tier:"better",logo:"m-s-realty-developers",w:630,h:314,s:48},
{name:"Dynamix Group",tier:"better",logo:"dynamix-group",w:530,h:351,s:42},
{name:"Mehta Jaising Builders LLP",tier:"better",logo:"mehta-jaising-builders-llp",w:281,h:50,s:76},
{name:"Radius Developers LLP",tier:"better",logo:"radius-developers-llp",w:171,h:47,s:65},
{name:"Sunteck Realty Ltd.",tier:"better",logo:"sunteck-realty-ltd",w:386,h:111,s:64},
{name:"Patel Engineering Ltd.",tier:"better",logo:"patel-engineering-ltd",w:394,h:208,s:47},
{name:"Zeus Housing Company",tier:"better"},
{name:"Mayur Farms, Karjat",tier:"good"},
{name:"Marwah Steels Pvt. Ltd.",tier:"good"}, // name in type until the client sends an official logo
{name:"Sumer Group",tier:"good"},
{name:"Prince Care Realty",tier:"good",logo:"prince-care-realty",w:259,h:74,s:64},
{name:"Larsen & Toubro Limited",tier:"good",logo:"larsen-and-toubro-limited",w:225,h:225,s:34},
{name:"RNA Builders Limited",tier:"good",logo:"rna-builders-limited",w:401,h:401,s:34},
{name:"Vakratunda Buildcon Pvt. Ltd.",tier:"good"},
{name:"Hubtown Limited",tier:"good",logo:"hubtown-limited",w:512,h:64,s:76},
{name:"Shah Constructions",tier:"good",logo:"shah-constructions",w:497,h:91,s:76},
{name:"Woodstock Group",tier:"good",logo:"woodstock-group",w:281,h:246,s:37,tile:"#293541"},
{name:"Fankaar Interiors, Delhi",tier:"good"}];

// Client testimonials. While this list is empty the section and its menu entry stay hidden.
// Only add real quotes the client has permission to publish. logo is optional: a file in img/clients/, without .webp
// {quote: 'What they said.', name: 'Full name', role: 'Job title', company: 'Company', logo: 'viceroy-properties-llp'},
export const TESTIMONIALS = [];

// name, text, photo in img/service/, what the photo shows
export const SERVICES = [
['Tile installation','Floor and wall tiles, set to one line so the joints run straight from the floor up the wall.','tile','Café with plank tile flooring and stone-clad walls'],
['Marble installation','Marble flooring and wall panels. Slabs cut from one block are opened like a book, so the veins mirror across the joint.','marble','Lift lobby lined with veined marble slabs'],
['Granite and stone works','Natural stone for the places that take the most wear: steps, thresholds, counters and entrances.','granite','Building entrance in grey stone, with the walls and threshold in one material'],
['Stone cladding','Interior and exterior walls faced in stone, course over course.','cladding','Stone-clad columns at 96 Tagore, Santacruz'],
['Flooring solutions','Complete floors with their patterns, borders and surface finish.','flooring','Banded stone paving at 96 Tagore, Santacruz'],
['Specialised fixing works','Cutting, fitting and finishing where a straight tile will not do. Medallions, curves and awkward corners.','special','Stone column with a cut diamond pattern at 96 Tagore, Santacruz']];

// Awards, read from the certificates and the trophy. Photos are in img/awards/.
export const AWARDS = [
['August 2023','Quality Champion of the Month','Viceroy Properties'],
['August 2025','Contractor of the Month','Viceroy Properties'],
['August 2025','The Key Contributor Award','Viceroy Properties']];
export const AWARD_PHOTOS = [
['ceremony','Amar Singh receiving the trophy and certificate from Viceroy Properties'],
['contractor-of-the-month-2025','Contractor of the Month certificate, August 2025'],
['key-contributor-2025','The Key Contributor Award trophy, August 2025'],
['quality-champion-2023','Quality Champion of the Month certificate, August 2023'],
['team','The AP Civilworks site team with their certificates']];

// Meet the Team (About Us). Photos from the client's MORE PHOTOS folder, 24 Dec. Files in img/team/ (-s is the small version).
// The site in them is still under construction: it stays out of ONGOING until the client names it.
export const TEAM_PHOTOS = [
['crew','The AP Civilworks crew in hard hats, lined up across a paved courtyard at a building site'],
['crew-close','Ten members of the AP Civilworks crew in hard hats and safety vests on site'],
['crew-four','A closer view of AP Civilworks crew members in hard hats on site']];
// Names and roles under the team photos. Left empty until the client sends them.
// {name: 'Full name', role: 'Role'},
export const TEAM = [];

// Finished floors and walls from recent sites (Our Services). Files in img/sites/.
// Not named, and not yet confirmed as AP Civilworks' own work: ask the client before naming a project or claiming the work.
export const SITE_PHOTOS = [
['tiled-room','Room floored in large grey tiles laid in a staggered pattern'],
['lift-lobby','Lift lobby and corridor in pale large-format floor tiles'],
['corridor','Corridor in pale floor tiles, joints running straight to the window'],
['panelled-lobby','Wood-panelled lobby with a stone-look tiled floor'],
['feature-wall','Lit feature wall in carved stone above a tiled floor']];

(function (lib, img, cjs, ss) {

var p; // shortcut to reference prototypes
lib.webFontTxtFilters = {}; 
var rect; // used to reference frame bounds

// library properties:
lib.properties = {
	width: 800,
	height: 600,
	fps: 32,
	color: "#FFFFFF",
	opacity: 1.00,
	webfonts: {},
	manifest: [
		{src:"library/images/storage_atlas_.png", id:"storage_atlas_"},
		{src:"library/images/storage_atlas_2.png", id:"storage_atlas_2"},
		{src:"library/images/storage_atlas_3.png", id:"storage_atlas_3"},
		{src:"library/images/storage_atlas_4.png", id:"storage_atlas_4"},
		{src:"library/images/storage_atlas_5.png", id:"storage_atlas_5"},
		{src:"library/images/storage_atlas_6.png", id:"storage_atlas_6"},
		{src:"library/images/storage_atlas_7.png", id:"storage_atlas_7"},
		{src:"library/images/storage_atlas_8.png", id:"storage_atlas_8"},
		{src:"library/images/storage_atlas_9.png", id:"storage_atlas_9"},
		{src:"library/images/storage_atlas_10.png", id:"storage_atlas_10"}
	]
};



lib.ssMetadata = [
		{name:"storage_atlas_", frames: [[0,602,1200,600],[0,0,1200,600]]},
		{name:"storage_atlas_2", frames: [[0,602,1200,600],[0,0,1200,600]]},
		{name:"storage_atlas_3", frames: [[0,0,1200,600]]},
		{name:"storage_atlas_4", frames: [[0,0,697,697]]},
		{name:"storage_atlas_5", frames: [[0,0,697,697]]},
		{name:"storage_atlas_6", frames: [[0,0,697,697]]},
		{name:"storage_atlas_7", frames: [[0,0,697,697]]},
		{name:"storage_atlas_8", frames: [[602,0,540,540],[0,0,600,600],[0,602,520,620],[522,602,520,620]]},
		{name:"storage_atlas_9", frames: [[502,202,380,340],[0,202,500,300],[382,544,330,290],[382,836,330,290],[714,544,330,290],[714,836,330,290],[0,0,1200,200],[884,202,380,340],[0,504,380,340],[0,846,380,340]]},
		{name:"storage_atlas_10", frames: [[1148,764,140,100],[0,736,140,100],[524,292,190,190],[996,0,140,460],[304,657,120,120],[1260,149,40,120],[1138,0,120,380],[1148,642,120,120],[1260,271,24,180],[274,779,100,100],[426,727,120,120],[548,727,120,120],[670,727,120,120],[152,728,120,120],[332,292,190,190],[0,0,330,290],[332,0,330,290],[0,292,330,290],[664,0,330,290],[863,652,220,80],[521,645,340,80],[908,462,186,188],[478,657,40,55],[376,779,40,43],[1286,271,10,11],[908,292,69,94],[1138,382,100,73],[908,388,57,60],[580,849,99,100],[967,388,23,38],[863,618,31,31],[426,657,50,50],[1260,0,40,147],[152,584,150,142],[1036,734,50,210],[1096,642,50,297],[1096,462,194,178],[332,484,187,171],[709,484,187,132],[521,484,186,159],[0,584,150,150],[0,838,100,100],[376,849,100,100],[716,292,190,190],[792,734,120,120],[914,734,120,120],[478,849,100,100]]}
];


lib.webfontAvailable = function(family) { 
	lib.properties.webfonts[family] = true;
	var txtFilters = lib.webFontTxtFilters && lib.webFontTxtFilters[family] || [];
	for(var f = 0; f < txtFilters.length; ++f) {
		txtFilters[f].updateCache();
	}
};
// symbols:



(lib.back_1_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.back_2_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.background_1_img = function() {
	this.spriteSheet = ss["storage_atlas_2"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.background_2_img = function() {
	this.spriteSheet = ss["storage_atlas_3"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.bg_large_buttons_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.bg_panel_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.bg_photo_container_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.bg_small_buttons_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.bg_title_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.check_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.color_bar_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.copyright_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.credits_1_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.cupids_arrow_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.curtain_1_img = function() {
	this.spriteSheet = ss["storage_atlas_"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.curtain_2_img = function() {
	this.spriteSheet = ss["storage_atlas_2"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.curtain_3_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.decor_bottom_1_img = function() {
	this.spriteSheet = ss["storage_atlas_4"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.decor_bottom_2_img = function() {
	this.spriteSheet = ss["storage_atlas_6"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.decor_bottom_3_img = function() {
	this.spriteSheet = ss["storage_atlas_5"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.decor_bottom_4_img = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.eraser_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.free_games_1_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.free_games_2_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.full_screen_1_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.full_screen_2_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.hero_1_0_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.hero_2_0_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.heroes_0_img = function() {
	this.spriteSheet = ss["storage_atlas_"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.instruction_1_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.location_0_1_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.location_0_2_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.location_0_3_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.location_0_4_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.location_1_1_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.location_1_2_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.location_1_3_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.location_1_4_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.logo_1_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.logotype_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.lower_shadow_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.more_games_10_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(21);
}).prototype = p = new cjs.Sprite();



(lib.more_games_11_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(22);
}).prototype = p = new cjs.Sprite();



(lib.more_games_12_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(23);
}).prototype = p = new cjs.Sprite();



(lib.more_games_13_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(24);
}).prototype = p = new cjs.Sprite();



(lib.more_games_14_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(25);
}).prototype = p = new cjs.Sprite();



(lib.more_games_15_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(26);
}).prototype = p = new cjs.Sprite();



(lib.more_games_16_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(27);
}).prototype = p = new cjs.Sprite();



(lib.more_games_17_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(28);
}).prototype = p = new cjs.Sprite();



(lib.more_games_18_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(29);
}).prototype = p = new cjs.Sprite();



(lib.more_games_19_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(30);
}).prototype = p = new cjs.Sprite();



(lib.more_games_1_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(31);
}).prototype = p = new cjs.Sprite();



(lib.more_games_2_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(32);
}).prototype = p = new cjs.Sprite();



(lib.more_games_3_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(33);
}).prototype = p = new cjs.Sprite();



(lib.more_games_4_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(34);
}).prototype = p = new cjs.Sprite();



(lib.more_games_5_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(35);
}).prototype = p = new cjs.Sprite();



(lib.more_games_6_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(36);
}).prototype = p = new cjs.Sprite();



(lib.more_games_7_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(37);
}).prototype = p = new cjs.Sprite();



(lib.more_games_8_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(38);
}).prototype = p = new cjs.Sprite();



(lib.more_games_9_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(39);
}).prototype = p = new cjs.Sprite();



(lib.photo_1_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(40);
}).prototype = p = new cjs.Sprite();



(lib.photo_2_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(41);
}).prototype = p = new cjs.Sprite();



(lib.pipet_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(42);
}).prototype = p = new cjs.Sprite();



(lib.play_1_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(43);
}).prototype = p = new cjs.Sprite();



(lib.remove_1_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(44);
}).prototype = p = new cjs.Sprite();



(lib.sound_1_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(45);
}).prototype = p = new cjs.Sprite();



(lib.sound_2_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(46);
}).prototype = p = new cjs.Sprite();



(lib.title_en_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.title_fr_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.title_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.preloader_18_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F77EBB").s().p("AiVAAICVhiICWBiIiWBjg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// graph
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F82991").s().p("AkqAAIEqjGIErDGIkrDHg");

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-20,60,40);
p.frameBounds = [rect];


(lib.preloader_15_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(255,255,255,0)","#FFFFFF"],[0,1],5.8,10.1,-7.6,-13.1).s().p("AhHCHQhAgCgYgqQgXgoAdg2QAeg5BEgmQBAgmA/ACQBAACAYApQAXApgeA2QgdA4hCAnQg+Akg9AAIgGAAg");
	this.shape.setTransform(-54,-91.1,1.97,1.97);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.lf(["rgba(255,255,255,0)","#FFFFFF"],[0,1],-2.2,5.9,3,-7.9).s().p("AgUA7QglgHgUgVQgUgVAKgXQAJgZAggMQAhgOAjAHQAlAFAUAVQATAWgJAWQgKAZggAMQgXAKgYAAQgKAAgKgBg");
	this.shape_1.setTransform(0.2,-117.4,1.97,1.97);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// graph
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.lf(["#FFFFFF","rgba(255,255,255,0)"],[0,0.976],-0.8,-102.7,-0.7,33.2).s().p("AmUFDQioiGABi9QgBi9CoiGQCoiGDsAAQDtAACoCGQCnCGAAC9QAAC9inCGQioCGjtABQjsgBioiGg");
	this.shape_2.setTransform(0.5,-47.8,1.97,1.97);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	// graph
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.lf(["rgba(152,172,255,0)","#BFC2FF"],[0,1],0.5,4.5,0.5,38.5).s().p("Am5B1QivitgIjzQALC0CsB/QC3CKECAAQEDAAC4iKQCph/ANiyQgJDyitCsQi4C3kDAAQkCAAi3i3g");
	this.shape_3.setTransform(0,64.1,1.97,1.97);

	this.timeline.addTween(cjs.Tween.get(this.shape_3).wait(1));

	// graph
	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.rf(["rgba(255,145,175,0)","#E023A0","rgba(205,24,144,0)"],[0,0.667,1],17,-23,0,17,-23,112.1).s().p("An1H2QjQjQAAkmQAAklDQjQQDQjQElAAQEmAADQDQQDQDQAAElQAAEmjQDQQjQDQkmAAQklAAjQjQg");
	this.shape_4.setTransform(0,0,1.97,1.97);

	this.timeline.addTween(cjs.Tween.get(this.shape_4).wait(1));

	// graph
	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.lf(["#F252BC","#F87BCE"],[0,1],0,63,0,-69).s().p("An1H2QjQjQAAkmQAAklDQjQQDQjQElAAQEmAADQDQQDQDQAAElQAAEmjQDQQjQDQkmAAQklAAjQjQg");
	this.shape_5.setTransform(0,0,1.97,1.97);

	this.timeline.addTween(cjs.Tween.get(this.shape_5).wait(1));

	// graph
	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("rgba(0,0,0,0.2)").s().p("AvcPeQmbmaAApEQAApDGbmZQGZmbJDAAQJEAAGaGbQGZGZAAJDQAAJEmZGaQmaGZpEAAQpDAAmZmZg");
	this.shape_6.setTransform(4.7,4.7);

	this.timeline.addTween(cjs.Tween.get(this.shape_6).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,284.7,284.7);
p.frameBounds = [rect];


(lib.preloader_13_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#FFFFFF","#FFCCFF"],[0,1],0,-59.9,0,60).s().p("AmoJIQgZgRgPgbQgOgeAAggIAAu7QAAggAOgeQAPgbAZgRQAZgQAdAAQAdAAAaAQILkHfQAZARAPAcQAOAcAAAfQAAAggOAcQgPAcgZARIrkHfQgaAQgdAAQgdAAgZgQg");
	this.shape.setTransform(2,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-46,-60,96,120);
p.frameBounds = [rect];


(lib.preloader_11_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("A07FeQigAAAAihIAAl5QAAihCgAAMAp3AAAQCgAAAAChIAAF5QAAChigAAg");
	this.shape.setTransform(150,35);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,300,70);
p.frameBounds = [rect];


(lib.preloader_10_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.098)").s().p("A0TgGIAAhkMAonAAAIAABkQqGBxqKAAQqIAAqPhxg");
	this.shape.setTransform(130,10.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,260,21.5);
p.frameBounds = [rect];


(lib.preloader_8_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#F77EBB","#F82991"],[0,1],0,17,0,-17).s().p("Ax8CqQhHAAgygyQgygyABhGQgBhFAygyQAygyBHABMAj5AAAQBHgBAyAyQAxAyAABFQAABGgxAyQgyAyhHAAg");
	this.shape.setTransform(130,15);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// graph
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.lf(["#F77EBB","#F82991"],[0,1],0,-25,0,25).s().p("AyvD5QhTABg6g7Qg6g7AAhTIAAhiQAAhTA6g6QA6g6BTAAMAlfAAAQBTAAA6A6QA6A6ABBTIAABiQgBBTg6A7Qg6A7hTgBg");
	this.shape_1.setTransform(130,15);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-10,-10,280,50);
p.frameBounds = [rect];


(lib.preloader_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#66CCFF","#6699FF","#66CCFF"],[0,0.494,1],20,15,20,-15).s().p("A0TCVIAAkqMAonAAAIAAEqg");
	this.shape.setTransform(130,15);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,260,30);
p.frameBounds = [rect];


(lib.preloader_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("A3bXcMAAAgu3MAu3AAAMAAAAu3g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-150,-150,300,300);
p.frameBounds = [rect];


(lib.preloader_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F82991").s().p("AgKDkQgUgHgWgOQhZgygrgmQgygsgdgwQgkg5ABg4QAAhRA/glQApgZAxAAQA5AAAnAZQAcAQAVAgQAVggAdgQQAmgZA6AAQAyAAAoAZQBAAlAABRQAAA4gkA5QgdAwgyAsQgrAmhZAyQgWAOgTAHQgHACgFAAQgFAAgFgCg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-23,60,46.1);
p.frameBounds = [rect];


(lib.preloader_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F77EBB").s().p("EhduAu4MAAAhdvMC7dAAAMAAABdvg");
	this.shape.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.instruction_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.text = new cjs.Text("text", "100px 'Arial'");
	this.text.lineHeight = 114;
	this.text.lineWidth = 317;
	this.text.setTransform(-158.4,-55.8);

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-160.4,-57.8,321,115.8);
p.frameBounds = [rect];


(lib.instruction_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFCCFF").s().p("EhduAu4MAAAhdvMC7dAAAMAAABdvg");
	this.shape.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.size_brush_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#333333").s().p("AlfFgQiUiRAAjPQAAjOCUiSQCRiTDOAAQDPAACTCTQCSCSAADOQAADPiSCRQiTCUjPAAQjOAAiRiUg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect];


(lib.pipet_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(109,141,185,0.965)").s().p("AgxAnIAAhiIBjAAIAABiIgyAVg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-5,-6,10,12);
p.frameBounds = [rect];


(lib.lower_shadow_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.lower_shadow_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,1200,200);
p.frameBounds = [rect];


(lib.hero_2_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.hero_2_0_img();
	this.instance.setTransform(-200,-238,0.769,0.769);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-238,400,476.9);
p.frameBounds = [rect];


(lib.hero_1_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.hero_1_0_img();
	this.instance.setTransform(-200,-238,0.769,0.769);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-238,400,476.9);
p.frameBounds = [rect];


(lib.figure_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("Eg2rA2sMAAAhtXMBtXAAAMAAABtXg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-350,-350,700,700);
p.frameBounds = [rect];


(lib.eraser_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.eraser_img();
	this.instance.setTransform(-40,-40,0.8,0.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-40,80,80);
p.frameBounds = [rect];


(lib.decor_top_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.decor_bottom_4_img();
	this.instance.setTransform(-250,-250,0.717,0.717);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-250,-250,500,500);
p.frameBounds = [rect];


(lib.decor_top_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.decor_bottom_3_img();
	this.instance.setTransform(-250,-250,0.717,0.717);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-250,-250,500,500);
p.frameBounds = [rect];


(lib.decor_top_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.decor_bottom_2_img();
	this.instance.setTransform(-250,-250,0.717,0.717);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-250,-250,500,500);
p.frameBounds = [rect];


(lib.decor_top_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.decor_bottom_1_img();
	this.instance.setTransform(-250,-250,0.717,0.717);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-250,-250,500,500);
p.frameBounds = [rect];


(lib.cupids_arrow_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.cupids_arrow_img();
	this.instance.setTransform(-12,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-12,-90,24,180);
p.frameBounds = [rect];


(lib.color_bar_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.color_bar_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,120,380);
p.frameBounds = [rect];


(lib.check_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.check_img();
	this.instance.setTransform(-20,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-60,40,120);
p.frameBounds = [rect];


(lib.body_title_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{en:0,ru:1,de:2,fr:3,es:4,pt:5,tr:6,ja:7});

	// graph
	this.instance = new lib.title_en_img();
	this.instance.setTransform(-190,-170);

	this.instance_1 = new lib.title_ru_img();
	this.instance_1.setTransform(-190,-170);

	this.instance_2 = new lib.title_fr_img();
	this.instance_2.setTransform(-190,-170);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(1).to({_off:false},0).to({_off:true},1).wait(1).to({_off:false},0).wait(4));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-190,-170,380,340);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect];


(lib.body_part_4_12_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0033").s().p("AnGFpIgEhJQAAg6AOgmQAKgZAQgQQASgSAUgFQANgDAOADQATAFAOAPQAhAhgDAvQgBANgDAMQAMgDANgBQAvgDAhAhQAPAPAFASQADAPgDAMQgFAUgSASQgQAQgYAKQgmAPg7gBIhJgEQgnAAgWAJQAJgWAAgngAg0DeIh0hRIgkgaQhZhAgpg5Qg3hNAAhfQAAh+A6g5QA5g5BggDQBfgCBJBIQAZAbAVAgQAWggAagbQBKhIBfACQBcADA5A1IAEAEQA6A5AAB+QAABfg3BNQgqA5hYBAQgyAkhnBHQg3AqgjAoQgjgog1gqg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-46.4,-42.2,92.9,84.5);
p.frameBounds = [rect];


(lib.body_part_4_11_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AkcDeIhamkICUgGIAEAKIAKAjQAHAbAIAKQAKAMATANQATANAFAAQASAAAAgUQAAgMgIgQQgKgTgGgMQgIgUgGgXIHSgPIBJG7g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-37.5,-22.2,75,44.5);
p.frameBounds = [rect];


(lib.body_part_4_10_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("ADJQQQgYAAgwgeQgtgcgPgWQgxAegwgaQgZAlgvAUQgsATgeAAQgOAAgEgGQgDgDAAgJQAAgOAMgXQAMgXAAgRIgBgEQgCgNgNgkQgRgsAAg2QAAgrAMgVQAJgSAQAAQANAAA1AmQAwAhAcAsQAZgMAQAAQAhAAAdAWQAZgVA9gtQAlgbAfAAQAPAAANAPQAOARAAAeQAAAhgSAjQgHAOgQAYIAAAAIgDAFIgIAMQAKAWAGArQAFAsgVACgAMyOAQgEgCgEgHQgHgMgCgaQgBgagIgOQgFgIgggbIgEgDQgkgegbgvQgVglgBgYQAAgUANgIQAMgHBAAGQA7AFAtAZQAOgVANgJIAFgDQAcgRAkAGQALgfAfhGQASgpAcgQQANgHASAGQAVAIAPAZQAOAZAEAjIAAAJQABAVgDArQATAOAbAjQAUAagFAOQgCAFgEACIgSAKQgUAMg5gCQg1gBgYgLQgcAyg4ACIgCARQgGAkgZAhIgJAMQgYAcgXANQgIAFgFAAIgFgBgAt4M2QgFgBgEgDIgOgPQgRgRgNg3QgMgzAEgaQg3gPgRg1IgXADQgiABgigOIgOgGQgigQgSgSQgKgJABgHQABgFAGgFQAKgLAYgIQAZgIAMgMQAHgHATgpQATgrAngnQAegeAXgGQATgGALALQAKAJALA/IAAABQAKA6gLAyQAXAIAMALIAEADQAYAXAEAkQAhADBLAMQAsAHAXAWQAKALgBATQgDAXgUAUQgXAXgmANIgCABQgUAGgpAHQgJAXgaAjQgUAZgOAAIgBAAgAvsItIARgNIgDgDIgOAQgAhtiqQgTgHgXgOIghgVIAag/QAPAHAMADQApALBVAAQBmAABsgQIA4gKQA+gMA1gQIAAAGQAAAagEAXQgBAGAGASQAFAPALAXIAAACIABAAIgrANIgQAEQgeAHgfAGQhaAPhiAAQh7AAhIgagAoAqJQgFgXgBgcQgCgSAAgTQAAgSACgMQgIADgIAAQgXAAgCgdIgxgMIgegHIgMgDQgogLAAgQQAAgQAdgYQAggbAEgKIAKg1QAGggAYAAQAYAAAgAuIAOAXQAOAXALAaIgKAEIALgBQAdACAAAeIAAAEQBCgDAqAfQAWARAIASQAAANgVAbQgXAfgaAOQgGADgVAGQgNAEgFAKQgZAvgFAJQgLAQgLAAQgOAAgJgtgAIUq0IgGgOQgWgzgNgRQgTgYgmgOQghgMAAgCQAAgMAjgeQAQgOAJgMIgZgeIgLgMQgpgxgSgUIAAgKIACgYIANAAQAVAJAwAYQAeAQANgBQAYgCAXAGQAaAGAAAKIgNAWQgNAUgHANIAFAQIAAALIgBAMIgBAEIAAAAQASAUAHAcQAJAjADAcIAAASQAAAQgBANQgBALgDAKQgFAZgKAAQgJAAgMgXgAkUsSIAUgTQBKhCBXAAQAuAABCAYQBEAXAFAAQAWgTAcgTQA3gnA+AAQA1AAApAYIAHAMQANAWAMAdIgOgIQgkgTggAAQhEAAg5AeQgtAYgSAeIgCADQgigXgjgJQg/gShRAAQhTAAg9AhQg8AggzBFQAhhDAwgxg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-118.8,-104,237.7,208.1);
p.frameBounds = [rect];


(lib.body_part_4_9_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("ANFJ/IABgGIAEgfQADgdAAgbQAAiyhhi3QhMiPhNgvQgEglgOggQgVATgdABQgkgBgbggIgCgCQgSgYgEgbQgWANgUAAQgHAAgHgBQgXgGgRgUQgTgYgFgkQgMAFgMAAQgTgBgOgGQgFAMgMALQgWAVgfAAQgYAAgWgOIgJgHQgMgKgHgMQgeANghAAQgrAAgbgmIgEgFQgPgXgEgWQgKAEgLABQACAHAAAJQAAAggeAjQgfAjgdAAQgFAAgWgHIgXgIQgJAUgPAPIgKAJQgaASgjABQgsgBgdgiQgLgOgGgRQgHgQgBgTIgCAAQgbAAgVgMQgOgJgHgNQgJAHgKAFQAFADADAEQAKALAAATQAAASgKAUQgPAegcAAIgPgHQgEAZgNAWIgFAIQgTAZgfAEQgRApgHAkQg+A2g8ByQhhC3AACyQAAAbADAdIAEAfIABAGIALAkQgNgZgLggIgHgWIgVh0QgEgqAAgxIAAgIIAAgTQADg4ALg3QAFgXAHgYQAMgsATgrQAlhVAog8QgdgEgUgUQgQgQgGgVQgDgNAAgOQAAgJAEgNQgYgDgPgQQgKgKgEgLQgEgKAAgKQAAgUAGgJQAHgMARgFIgRgfQgSgdAAgXQAAg/AhglQAhgmA6AAQAWABAcAPQADgOALgPQAWgdAmAAQALAAAJADQARAFAMAOQAMAPAGAWQARgGAXgBQgCgJAAgMQAAgkAbghQAfgiArgBQAlAAAfARQAEgaAWgXQAeggAqgBQAJAAASAHQAOAEAKAFQANgDAVAAQA/AAAbAwQASAeAAAqIAAAEQASADAUALQACgiAagdQAeggAogBIABAAIANADQAJgcAYgXQAlglA1ABQASAAARAEQAhALAaAgQAaAiADAnQAoAEAbAoIAHAMQAFgHAIgHQAhghAkAAQAVABAVAJIAIAFQAIgLAMgKQAkgfAzAAQA9AAAoAoQAmAlAAAxQAAAIgIAbIgJAaQALAIALAPQAUAcAAAYQAAATgFAPQgIAdgWAXQgSARgSAIQALAGAEADQAXATAAAfQAAAdgZAgIgFAEQgKANgLAIQAsA7AoBSIASAoQALAYAJAaQATA4AKA7QAIA1AAA2QAAB3gZBYIgHAWQgLAggNAZIALgkg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-88.3,-67.6,176.6,135.2);
p.frameBounds = [rect];


(lib.body_part_4_8_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF99FF").s().p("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");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-135.9,-121,271.9,242.2);
p.frameBounds = [rect];


(lib.body_part_4_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AvIJxQgghiAAhrQAAh3Aih+QAUhJAkg/QAagsAkgqQAEALAJAKQAQAPAXAEQgEALAAAJQAAAOAEAMQAFAWAQAQQAUATAeAFQgpA+glBVQgSArgNAsQgHAXgEAYQgMA2gCA5IgBATIAAAIQAAAwAFArIAVB0QgQgFgUAAQgXAAgSAKQgggegZhNgAOSLSQgUAAgQAFQAahYAAh3QAAg2gJg1QgJg7gUg4QgJgagKgYIgSgoQgphVgsg6QALgJALgMIAEgFQAagfAAgbQAAgfgXgTQgEgEgMgGQATgHARgSQAXgWAIgdQANARAVAfQApA9AgA3IAPAeQAVAzAPBHQATBZAABzQAABygPBRQgQBQgZBXQgOgFgRAAgAgCGZIgMgWQgJAggYAXQgdAbglAAQgqAAgng3QgFAQgNAMQgWAUgiAAQgwAAgngaIgHAFQgbAVghAAQgsAAglgZQgdgTgZgkQg1hMAAhhQAAgeAHgfQAHgmAQgpQAfgEAUgaIAFgHQANgWADgXIAQAHQAcAAAOgeQAKgUAAgSQAAgTgJgMQgEgEgEgCQAKgGAIgGQAHANAPAJQAVAMAaAAIADAAQABATAGAQQAGAQAMAOQAcAhAsAAQAjAAAagQIAKgJQAQgPAJgUIAWAIQAWAHAFAAQAeAAAegjQAegjAAghQAAgIgBgHQAKgBAKgFQAEAXANAWIAFAGQAdAmAqAAQAhAAAegNQAHAMAMAKIAKAHQAVAOAZAAQAfAAAWgVQAMgLAFgNQAOAHASAAQANAAAMgEQAEAkATAYQARAUAXADQAHACAIAAQAUAAAWgLQAEAZASAXIACADQAaAgAkAAQAeAAAUgUQAOAhAFAlQABAQAAARQAABngqBcIgFAKQgYAwgcAWQgWARgZAAQgaAAgXgWQgVgWgDgfIgDAFQgpBGgxAAQgpAAgggtQgOgUgIgYQgGAXgJAYQgdBIg2AAQhMAAgnhGgAoxliQgMgOgQgFQgGgXAAgUQAAhRA/gvQA1goBEAAQAfAAApAIIACAAIAAgKQAAg8A8grQA8gqBUAAQCQAAAuBKIABABQAhgSAjAAQA9AAAkAlQAUgSAGgDQAngaAyAAQBkAABBBLQA6BCAABOQgGAngGAWQgVgKgVAAQgkAAghAhQgHAHgFAHIgIgMQgbgogogEQgCgngbgiQgZgggigLQgQgFgTAAQg0AAgmAlQgXAXgJAbIgOgCIAAAAQgoABgfAgQgaAdgCAiQgTgLgTgDIAAgEQAAgqgRgfQgbgvg/AAQgWAAgNADQgJgGgOgEQgSgGgJAAQgrAAgeAhQgVAXgFAaQgegRglAAQgsAAgeAjQgcAgAAAlQAAALADAKQgXABgRAGQgGgWgNgPg");
	this.shape.setTransform(-2.1,-3.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-102.2,-76.9,200.3,146.6);
p.frameBounds = [rect];


(lib.body_part_4_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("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");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-134.7,-204.7,269.6,409.5);
p.frameBounds = [rect];


(lib.body_part_4_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AAAONQhSBIhxAAQh/AAhZhZQhZhZAAh/QAAh+BZhaQARgQATgOQgrgaglgmQh4h4AAiqQAAioB4h5QAtgtA1gcQgXhFAAhOQAAi6CAiFIAGgGQCHiGC8AAQCHAABrBEQAcgpAlgkQCfigDhAAQDQAACXCHIAAZZQgoAIgrAAQhfAAhPgmQghCHhpBpQiYCYjWAAQjXAAiXiYgAAfCTQgTAEgRATQgQAQgJAYQgPAnABA5IADBKQAAAngIAVQAVgIAlAAIBKADQA6ACAmgPQAYgKAQgQQATgSAFgUQADgNgEgOQgEgTgPgPQghgggwADQgMAAgMADQADgMAAgMQAEgwghggQgPgPgTgFIgNgBQgHAAgHABgADpmSQhfADg6A5Qg6A5AAB9QAABgA3BLQAqA7BYBAIAlAaIB0BRQA3ApAjApQAjgpA3gpQBmhHAygkQBZhAApg7QA3hLAAhgQAAh9g6g5IgDgEQg5g1hdgDQhfgDhJBJQgbAagVAgQgWgggagaQhHhGhbAAIgHAAgAtfDvQgrgqAAg9QAAg8ArgqQAqgpA8AAQA8AAArApQAqAqAAA8QAAA9gqAqQgrAqg8AAQg8AAgqgqgAwUhFQglgkAAg0QAAg0AlglQAlglA0AAQA0AAAkAlQAlAlAAA0QAAA0glAkQgkAlg0AAQg0AAglglgAxWmXQgQgQAAgWQAAgVAQgQQAPgPAWAAQAVAAAQAPQAPAQAAAVQAAAWgPAQQgQAPgVAAQgWAAgPgPg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-112.7,-106.2,225.5,212.4);
p.frameBounds = [rect];


(lib.body_part_4_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("A8BMZQhkgmhfg/QghgVgggYQgWgRgUgRQhGg6g0hAIAAmbIAKAGQBhBAArAoQAgAeA/BLIA3BCQCRCwBFCrQAUAyAVBGQg3gGhMgdgA7JCwQh4gDiPgrQh1gkhkg7IAAhiQAkgEATAAQDTAABWA8IACABQBWA8AkAwQAjAygBAYgAQdgHQAqkTBFjdIDahjIi9AMQASg0AUgwIABgCIgGAAQgqAAheAjQg3AUg7AbQguAWgxAZQjjB4iTCIIgBgNIABgIQAIgmBDh6QAzhbAyhFQAng2AngoQAsgtAugoIVXAAQjEBUjLB+IgLAGQhaA4hSA8QgfAVgdAXIgTigIgzDXQjeCziiDSQgtA5gpA9QAIg9AJg5gEgipgIcQAYgLAZgJQBwgqBtAAIAUAAQhDA7gwCVIgDAKIASgEQBXiFBrhKQBuALBfAlIAXAKQBrAuAuA2QgkAag1AiQhfA7hvAyIgZALQhWAlhkAbQhZAZhjAQIhHAMg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-221.8,-82.8,443.8,165.7);
p.frameBounds = [rect];


(lib.body_part_4_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AuSQrIAAyoIADgkQADg8AGg0QAKhsAThLQAOg2AVgzIHDAAIhGmmIAYgPQBig7B2gJIQfBfIACABIAGAAIAPACIA2AFIAAfug");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-91.5,-106.7,183,213.5);
p.frameBounds = [rect];


(lib.body_part_4_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AK7TOQAbitANioIAEg1QAIAFAKABQAPAAAJgLQALgKAAgOQACAKAIAIQAEAEAFACQAHAEAIAAQAPAAAKgKIAGgIQABAOAJAJQAKALAPAAQAPAAAJgLIAHgIQACAJAHAGQAKAKAPAAQAOAAALgKQAKgKAAgPIAAgHQACAFAEAFQALAKAOAAQAPAAAKgKQAKgKAAgPIAAgHQAKAKAPAAQAOAAALgKQAKgKAAgPQAAgHgDgHIAEAEQAKALAPgBQAOABAKgLQALgKgBgOQAAgIgCgGIAEADQAKALAOAAQAPAAAKgLQAKgKAAgOQAEAHAFAFQALALAPAAQAOAAAKgLQAKgJABgNIAFAHQALALAOAAQAOAAALgLQAKgKAAgOIgBgGIABAAQAKALAPAAQAPAAAKgLQAKgKAAgOQAAgJgEgHQAKAJAOABQAPAAAKgLQAKgKAAgOQAAgMgGgJQAJAHAMAAQAPAAAJgLQALgKAAgOQAAgNgJgKQAJAFALAAQAOABAKgLIABgBIAFAAIAALDgAijTOIAgh6QARg8A8hOIAAADQgBAPALAKQAKAKAPAAQAOAAAIgKQAEgFADgEIAAACQAAAOAKALQAKAKAPAAQAPAAAKgKQAFgFADgHQAAAOAKAJIAHAHQAIAEAKAAQAOAAAKgLQAKgJAAgNQAAAOALAKQAKALAOAAQAPAAAKgLQAKgKAAgMQADAGAFAGQALALAPgBQAOABAKgLQALgKAAgOIAAgCQACAGAEADQALALAOAAQAOAAALgLQAEgEAEgHIAOAIQgyBcgdCLgA4vTOMAAAgmbIAJAAQCQAABNB5QA7BcAABwQABBKgsBcQBFADAtA5QAnA0AAA+QAAApgOA2IAAABIAEAAQA1gBAiAoQAUAZAIAgQARgRAZgOQAsgZAogBQBQAAAmBCQAcAvAKBYIAKgDQAdgIAKAAQBPAAAmArQAOAQAKAaIilB+QgLg/gKgJQgLgLgTAFQgXAHgfAeQgmAngTAoQgTAqgIAHQgMAMgYAIQgYAIgLALQgFAFgBAFQgBAHAJAJQATASAhAQIAPAGQAiAOAigBIjBCZQgEA3AyBHIhXA6QgJASAAAKQAAAPALAKIABABQAJAJAOAAQAJAAAGgCQgJALAAAOQAAAPAKAJQALALAPAAQAJAAAHgEQgDAHAAAHQAAAPAKAJQALALAOAAQALAAAIgFQgDAGAAAIQAAAPAKAJQAKALAPAAQAKAAAIgFQgCAGAAAHQAAAPAKAKQAKAKAPAAQAOAAAKgKQABACAAAGQAAAPALAKQAKAKAOAAQAPAAAKgKQAFgGADgFQAAAJAEAHIAGAHQAKALAPAAQAOAAALgLQAIgHAEgLQADAGAFAEQAKALAPAAQANAAAKgKIgBAIQAAAOAKAKQALALAOAAQAOAAAKgJQgHAJABALQgBAOAKAKQALALAPAAQAOAAAKgLIAEgDQAAALAFAIIAEAFQALALAPAAQAOAAAKgLIAFgFQAGgIAAgKQACAGAFAEQAFAFAGADQAHADAHAAQAHAAAHgDIABAAQAFgDAEgFQALgKAAgOIAAgDQACAEAEAEQAKAKAPAAQAPAAAJgKIgEAbQgUBogiAtQhfB6gqBGgA21kWIACAAIgCAAg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-158.5,-123,317,246);
p.frameBounds = [rect];


(lib.body_part_4_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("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");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-250,-214.7,500,429.4);
p.frameBounds = [rect];


(lib.body_part_3_10_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AscAeQAcgeA8gpQA4gnBHgSQAdgHAZgCIAWgBQBCAAArAgQArAhgGAiQgFAegbATQgaATgkACQgkABg5gKIgIgBQg0gJghAAQhJAAgzAYQgxAXg/ArQA6hPAVgXgAMzATQgbgKgcgGQgfgEghAAIgPABIhBAFQhCAHgOAAQgvAAgZgXQgUgTAAgdQAAgeAjgWQAggUArAAQA8AAAxAQQAuAPAlAUQAYAKAgAZQAhAYAlBCIg5gag");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-87.6,-13.2,175.4,26.5);
p.frameBounds = [rect];


(lib.body_part_3_9_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AHNCnQjHiJAAhyQAAgoANgjQAKggAWgcQAyhBBTAAQA/AABMAwQAlAXApAkQApgkAlgXQBLgwBAAAQBTAAAyBBQAVAcAMAgQAMAjAAAoQAAAkgTAmIgEAIQgoBHhvBRIgZARIgjAYQhFAshcAyQh1hAhPg2gAtUCnQjHiJAAhyQAAgoAMgjQALggAWgcQAyhBBTAAQBAAABLAwQAlAXApAkQApgkAlgXQBLgwBAAAQBTAAAyBBQAWAcALAgQAMAjAAAoQAAByjHCJQhPA2h1BAQh1hAhPg2g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-105.2,-28.5,210.5,57.1);
p.frameBounds = [rect];


(lib.body_part_3_8_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AArDrIgnAAQA2htApg7QBNhsBegdQAAgMAEgMQAOgpA+gsIARgMQBYg5AyAAIAGAAQAoAEAdA0IAFAIQg+AOhIA1QhaBDgTBOQgLAuAFApQhcAwhIAsQg0AggrANQgRAGgNABgAiODEQgsgegogQQgzgVghgeIgMgLIABgQQAAgHgNgeQgWgzhBhDQhShWhRADQADgGAJgQIAMgSQAWgiAggRIABgBQB2AABHBGIAMANQAnAsAGAlIAVgKQAQAVAcAbIBPBNQBiBpAVBtIglAAIgCAQQhUgngXgQg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-58.5,-25.9,117.1,52);
p.frameBounds = [rect];


(lib.body_part_3_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("EAUZAjhQgdgOgNgfQgQgmAkhKQAPgcARgXQAJgLAGgGQAKgCAOADQAcACAfAJQBPAWARAnQANAfgJAfQgKAggcAMQgVAJgZgJQgPgGgMgLQgBARgHAPQgJAYgXAJQgMAFgMAAQgQAAgRgHgEgYaAiaQgZgKgMgbQgHgQgCgTQgOANgQAHQgbALgagKQgegMgMgjQgMgjANgjQARgrBZgdQAigLAfgEQAQgCAKAAIASATQAUAZARAfQAtBRgRArQgOAjggASQgTAKgTAAQgNAAgNgFgAcyeDQgmgcgFhcQgCgjAEggQACgQADgJQAJgHAOgFQAdgOAjgIQBagXAlAcQAeAWAJAkQAIAkgUAbQgQAVgdAGQgRACgTgEQAJARACASQAEAdgQAWQgUAaglADIgHAAQggAAgbgUgEggPAP/QgwgTgZgtQgYguARgrQAOgkAlgRQAXgKAbgCQgTgTgJgXQgQgmAOgkQARgrAxgRQAxgQAwATQA9AYAoB7QAQAwAGAsQADAWAAAOQgKALgRAOQgjAcgsAZQhRAtg3AAQgVAAgRgHgEAgkANmQgdgRgNgmQgHgYgFgyQgEg1gGgUQgDgLgFgIQAKgBALgDQAVgFAvgXQAugVAZgFQAngJAdARQAjAVAIAgQAHAdgQAaQgRAfgcAIQgOAEgaABQANAWAEAOQAGAcgSAfQgPAagcAJQgKADgKAAQgXAAgYgOgAfRzHQgbgGg0gYQg2gagXgGQgMgDgLABQAFgLADgMQAGgYAFg7QAFg5AJgbQAOgrAhgSQAogXAkAKQAgAKARAeQAVAjgIAfQgFAQgNAaQAcAAAQAEQAfAJAUAjQASAegHAgQgKAmgoAWQgWANgcAAQgNAAgOgDgEgjBgZdQgmgkgFgzQgFg0AgghQAbgcApgBQAZgBAaAJQgLgZABgZQgBgpAbgcQAgghA0ADQA0ADAlAkQAvAugKCBQgDAygMAsQgGAUgFAOQgOAGgUAGQgrANgzAGQgeAEgaAAQhTAAgkgjgAQ/92QgWAAgOgCQgJgLgMgTQgXgmgTgvQgvh4Agg6QAYgtAxgSQAxgTAoAXQAhATAMAnQAHAXgBAbQAWgQAYgGQAngLAiATQAoAWALAzQAKAzgZAtQggA6iAAXQgvAKgqAAIgFAAgAtp+8QgYgGg7gFQg5gFgbgJQgrgNgSghQgXgoAKglQAKgfAegSQAjgUAfAIQAQAEAaAOQAAgdAEgQQAJgfAjgUQAegRAgAHQAmAJAWAoQATAhgJAsQgGAcgYA0QgaA1gGAXQgDANABALQgLgFgMgEg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-228.5,-228.1,457.2,456.2);
p.frameBounds = [rect];


(lib.body_part_3_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("EAh2Ak0QgIgGgBgJIgThlIhfgnQgJgEgEgIQgEgJADgIQAEgKAIgEIBbgxIAHhmQABgJAHgHQAGgGAKAAQAKAAAGAHIBLBHIBjgZQAJgCAJAFQAHAEADAJQADAJgEAJIgsBcIA2BYQAFAHgCAKQgCAJgHAFQgIAGgKgBIhlgOIhCBOQgHAHgJACIgDAAQgIAAgGgFgEghmAj+IhSg/IhgAjQgJADgJgDQgIgEgEgJQgEgJADgIIAjhhIg/hSQgGgHABgJQABgKAHgHQAHgGAKABIBmADIA6hVQAFgIAKgCQAJgCAIAFQAJAFACAJIAdBjIBiAcQAJADAFAIQAFAIgDAJQgCAJgHAFIhVA7IADBnQABAJgHAHQgGAHgJABIgDAAQgIAAgGgFgEAidgV1QgJgBgGgHIg8hQIhjAJQgJABgHgGQgIgGgBgJQgBgJAFgHIA5hSIgnhcQgDgIADgJQADgIAIgEQAJgFAIADIBfAdIBMhBQAHgGAJABQAJAAAGAHQAHAGAAAJIACBkIBVAzQAIAEACAKQADAIgFAIQgEAIgIADIhfAhIgWBhQgCAJgIAFQgFAEgGAAIgFgBgApK+YQgJgGgCgLIgUhxIhrgrQgKgFgEgJQgFgKAEgKQADgKAKgFIBlg2IAIh0QACgKAHgHQAIgHALAAQALAAAHAIIBTBPIBvgbQALgDAJAFQAJAFADAKQAEAKgFAKIgyBoIA9BiQAGAJgCAKQgDAKgIAGQgJAHgKgBIhygQIhLBYQgHAIgKABIgEAAQgIAAgHgFg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-239.4,-236.1,478.8,472.3);
p.frameBounds = [rect];


(lib.body_part_3_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("Egi6Af7IEnkiIiRgpIE7jhIhfgZIHlj6Ij/DmICMAeIksDiICHAeIjDGFgAZeWsIhQCHIkTmkIEJC/IBfi/IFyF9IhuEdgA5T3EIh4BLIgykTIibBkIiHmVID1iHIA3EcICHg7IAZEYIB9gtIAAH+gAbM3iIiMgoIC0hzIiqgjIFKkTIEnB3IkYCcIBkBLIjSBaICbBaInvCHg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-223.5,-211.8,447.2,423.6);
p.frameBounds = [rect];


(lib.body_part_3_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF66FF").s().p("A7kTYQg3gjg0gtQgygsgvg2Qh1iKg5igQguiDgFiQQA6hpBWhLQBWhLBygtIHEiyQApgPApgTQhGAUhXADIiuAAQhmAChCARQijApiTBmQhiBEg+BPQgdAlgUAnQgIghgCgrIgBglQAAhqAZhoQAWhbArhbQAthjBEhhQAZgEAegCQB9gMCnAKQA/AEBYgdQBcgeBVg3QAtgdAmgfQghAMglAJQizAtjUgQQh5gJhoAqQg3AWgyAlQg0AngmAxQgNASgKAQQgEgbgCgRIgBgRQAAhaAniAIAFgQQAcgnAngiQB/hvCdAAQBYAACBAeQCBAeAzAAQBdAABQgcQAfgiAng1QAxhAA4hCQBdhtA0gkQC+iDDrgoQBHgMBSgEQCSgvCdgNQBAgGBAABIAEAAQA/ABA5AEQAlACAjAEQBsAMBUAaQA8ASAvAZQA0AbA2AiIARAGQCZA5CeBlQDnCTDiG7QA5APBNAAQCCAACHggQCIghB5AAQCWAAB6BuIANALIACAKQAQBRAAAmQAABRgZBjQgJAfgKAjQgiBngaAkQgMgwg0g5QgsgwgwgiQg2gjhugcQhjgZhDAAIh/AFQhXACg/gLQiBgYhMhaIAHA0IAWAUQCcCEC/AbQFaAyCbBcQApAYAiAdIAAAKQAAAhgDAgQgOCMhICQQgUAngYAoQg5Bdg9A3QgWAUgUANIADg9QgBjvhmh0QhAhIiKg4Qg0gVhAgTQg/gThEglIA5AsQAgAaAdAaQB2BqA9BtQBfCnANDqQg5BfhEBEIABgXIAGhTQgBkHhWijQgZgxgog3QATAzAmBRQAxCFABC2QAABegNBgIgIAyQgWARgYAPQh+BOiJAAIghgCQA9iAAfhMQA8iXAAiUQAAidg/iXQgYg7gphEQgfg3grg9IgNgSIgtDpIgJgBQgMAAgVAMQAFg6ABg0IAAgBQAEhmgCiTQgpg7gGgJIgMgWIgnAHQgLhIgjhZQg3iKhlicQhaiKhbhjIgdgfIAWAkQA3BZA0BiQAvBZAtD2QASBmAMBVIhZAIIh2AMIgHglIgRhdQAcAFAbALIA6AZQgmhEgggYQghgZgYgKIggiKQhNlEiAizQAnByAmCOQAxC7AcCjQgwgQg9AAQgqAAghAUQgjAWAAAfQAAAcAUATQAZAZAvAAQAOAABCgHIBBgHIAAABQAIA8AFA4QhuAWg7AKQhWANhhAAIhcgDIAAgMQAJiFAAhkQAAjDgkkRIgTiIIgFgjIAAAlQAAFGgjF0IgPCSIh2ALIgiADIgDgiQgNiNAAhEQAAjJAhj7QASiBAVhiQglB4glCVQhZF1gMEeIgvABQiNAAiZgZQhBgLgngJIAHg+IACgRIAIABQA6AKAkgBQAjgCAbgTQAagTAFggQAGghgrghQgrghhCAAIgWABQAQhQAXhUQBDj9BaixIgjAaQi0CIiQC3QhjB9hCDhQgVBKgNA9IAAABIAAABIgHAjIgiABQgbAAgdgDQhVBuhpBVIgCBEIAAAXQAAArADAuQgZgQgPAAQgHAAgGACQgZAHgWAkQgeAvAAA8QAABrAxA6QgOArAAA8QAABtBCBtQA6BdBSAuQgoAgglAZQgugFg1ghQg9gng2hDQh9idAAi/QAAigBXiRQALgRATgaQhRBKgrA1QieDBAADaQAACZBNCIQAUAjAVAfQgqgOg9gmg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-234.5,-129.2,469.1,258.5);
p.frameBounds = [rect];


(lib.body_part_3_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("Ah3OCQhsgCh1hEQhRgwh5hpQhjhXgwgoIkPCZQgMAHgSAAQhQAAg0g0QgngkgehLIgKgcIiQAoQhNh0gfiIQgMg8gGgmQBDgGBig7QBCgpCgh1QB6hcDYg7IAZgGIAJg6Qg3AghHABQg3gBgmgHQgwgLgegaQhOhEAAhHQAAg1Aig3QAXglAggbQANgcAUgbQArg5BFghQgSibDDgZQBRgDBSBWQBABDAWA1QANAeAAAIIAAAQIALALQAhAdAzAVQApAQArAeQAXAQBVAnIACgQIBNAAIAEAZQANgCARgFQApgOA1gfQBHgtBcgvQgFgpALgvQAUhPBZhDQBIg2A+gOQCIAIBDDJIAGAUQAoASAwA9IAOAVQA/AIAfA2QAeA1gBBAQgBBIg1A9QhEBOhhAAQhpAAhRhAIAKBMQAbAOA/APQBHAQAqAAQAtABBagIQBagHAwAAQDrAAB/ApQAYAHAVAKQAPAjABA2QAAA/gXBTQgKAmgMAdQA0AkAmAnQgmBehyBbQg5Atg/AiQg1AcgNABQgHABgFgBIgGgDIhfhAIgGADQgfARhCAyQg+AvgqAUQhCAdhNAAQg0ABgxglIAAgBIgGgEQgtgigUABQgmAAg5AzIhoBdIgWATIgjhJQgXAYgbAXQh6BrhxAbQgmAJglAAIgFAAg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-147.6,-89.8,295.2,179.6);
p.frameBounds = [rect];


(lib.body_part_3_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFCCFF").s().p("ABRfQIAAioQBzgbB6hrQAbgXAYgYIAjBJIAVgTIBohdQA6gzAlAAQAVAAAtAhIAFAEIAAABQgOAxgfBcQgxCQAAAeQAAAvARAngApsfQQANg+AAgHQAAhHgPgyQgIgegagxQgmhKgOhYICJhNQAxAoBiBWQB5BqBRAvQB1BEBqACIAEAXQALA/AAAgQAAAQgCAZgAhWD7IhPhOQgbgcgRgUIgUAJQgGglgngsIgNgNQhGhEh3AAIgBABQgfARgXAhIgLASIjvgQQhRgFhOggQhPghg4hVQgrhBggiGQhZgYgrguIgFgGQgyg6AAhrQAAg8AegvQAXgkAYgHQAHgCAGAAQAPAAAaAQQgDguAAgrQAAg4ACgjQBohVBWhuQAcADAbAAIAjgBIAGgjIAOABQBAgrAxgXQAygYBJAAQAiAAAzAJIgCARIgGBAQAmAJBCALQCYAZCNAAIAvgBQAMkgBal1QAkiVAkh4QgWBigPCBQgiD7AADJQAABEANCPIAEAiIAfgDIB4gLIAPiUQAjl0AAlGIAFgCIATCIQAkERAADDQAABkgICHIgBAMIBcADQBhAABWgNQA8gKBtgYQgFg4gHg8IAPgCQAgAAAgAHIAQBdIAHAnIB2gMIBZgKQgLhVgThmQgtj2gvhZQg0hig3hZIAIgFQBaBjBaCKQBmCcA2CKQAjBZALBIIAngHIAMAWQAGALApA7QACCTgDBmQgCA1gFA6QAVgMANAAIAIABQAbAFAZAnIAFAIIAEAIQAVApAAAyQAABrgyA6IgFAGQgaAcgsAUQgbANgjAJQghCGgpA/Qg4BVhPAhQhPAghRAFIisAMQgbgugkgHIgGgBIgBAAIAAAAIgBgBIgFgBQgxAAhYA4IgRAMQg5AogQAmQgIAVAAAKQhdAehOBuQgpA6g2BuQgWhthhhqgAFLtuQgtA6AABNQAAB0DHCJQBPA2B1BAQBcgyBFgsIAjgYIAZgRQBvhRAohJIAEgIQATgmAAgkQAAhNgtg6QgyhBhSAAQhAAAhMAwQglAXgpAkQgpgkglgXQhLgwhAAAQhSAAgzBBgAvWtuQgtA6AABNQAAB0DHCJQBPA2B1BAQB1hABPg2QDHiJAAh0QAAhNgtg6QgyhBhSAAQhAAAhMAwQglAXgpAkQgpgkglgXQhLgwhAAAQhSAAgzBBgAuLxZgAuLxZIgOgDQANg/AWhKQBBjhBjh9QCQi3C1iIIAigaQhaCxhDD9QgXBUgQBQQgYACgeAIQhHARg3AnQg9ArgcAeQgUAXg7BPgAJ81SQgdijgxi7QgmiOgmhyQB/CzBNFEIAgCKQgkgUgugPg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-133.8,-200,267.7,400.2);
p.frameBounds = [rect];


(lib.body_part_3_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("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");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-250,-250,500,500);
p.frameBounds = [rect];


(lib.body_part_2_10_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AsBTHQgQglgFgXQAegFAvgXQBHgkAsgfQAfgWAvgXIAlgRQAhgPA0gNIAwB0IAoBhIglAWIgjAUQhBAjgqAGIiMAWQhCALgQgBIgNABQgagogTgsgAFGLbIgJgPIAGgBQAYgEAZgHQArgWB9hHIAVgMIAkgVQA1gfAtgSQAeAnAVArQAaA5AKA/QAEAbACAdIADAKIgaAHQhAAQhCAEIgNABQgnADgvAJIg9AMQgTAEgqAPQglAOgCAAQgOhagjg9gAi/vhQhygngHhFQgGhGBpg7QBog7CZgOQCagOBzAnQBxAoAGBFQAGBGhoA7QhpA7ibAOQgoAEgkAAQhqAAhTgegAAxzfQh5AMhUAoQhUAoAFAvQADAuBaAZQBbAZB5gMQB7gLBUgoQBTgpgDguQgFgvhagZQg+gQhNAAQgjAAgnADg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-79.1,-130.8,158.2,261.6);
p.frameBounds = [rect];


(lib.body_part_2_9_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AjoHZQgggPgNg2QgMg9AUhLQAUhMAqgvQAqgtAnAKIAEABIBkAaIAUgjQAdg5Adg/QBrjxAgkIQAwgJAngEIgGAtQgVB9giB3QgzCzhICWQgTAngUAmIgPAcQgcAxgcAwQgQBSACA/IABBsg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-28.2,-53.7,56.6,107.4);
p.frameBounds = [rect];


(lib.body_part_2_8_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0033").s().p("ALnGFQC2g1Cmh2IAbAlIABABQiuCSjxBAQAUgmATgngAu7EZQgUgGgogZQgqgagWgIQgTgIgUgBQANgOAHgUQAJgWAJgwQAHgwAJgTQAPghAhgMQAfgOAhANQAhAKAOAgQANAcgIAdQgDAMgIANIgCACIADAAQATAEAQAJQAUANAKAYQAPAggNAhQgMAhghAOQgSAIgTAAQgPAAgPgFgACEmWICwg7IAEBwIgIACQgdAGgjANIgXAKIgUAIIgNAGIgiAOIgSAHg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-111.9,-46.6,223.9,93.2);
p.frameBounds = [rect];


(lib.body_part_2_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("ABbILQgIgfADgZQAKhohLgoIADgDQAYgJAMAAQAtAAAdAbQAZAYAXA2QAGANACAeIAFA9IAAADgAkpFlIAogWQBZgvAzgrIABABQAUAuAhAJIARAFQg1AqgaATQhFAvg/AaIgohTgAKTE3IgCgJQAbgHAAgZIAAgCIAMABQANgBAFgHQAGgGAAgHQAAgHgDgHQAGAFAEAAQAUAAAAgWQAAgNgLgQIgEgDQAOAIANABQAOAAAEgLQADgFAAgRIgCgLIgIgWIgUgqQgkARgxA0QgYAZgUAaQgTAbgQAcQgTgcgsg1QAfhAAsgwQA1g7AxgJQgKgKgJgIQgWgWgOgGQgPgIg1gWQgtgRgVgOIgIgDIADAFQgkAOgtBBQgkAygWA3IhQgrQALgkAdgrQA1hPBPgjIgDgEQgbgmgKgKQgTgTgUgIQAJgDAQgEQANgDAggCQA3BDARASQAQARAlAZQAlAaAnAVQAnAWAlAYQAjAXAYA3QAYA4AAAvQAAAlgZAzQgkBLhAAAQgSAAgIgFgAliDxIgZg0IBWhTIAWgUIi0gpIg8huQBwAeCwAqIAbAGIAWAFIASBOIAEARIgPgEQgmAvgwAvIhRBOIgUgogADkADQgXgLgggLIAHghQAMhEAAg/IgBgUQAWAEAXACQAPgFASgIQADAdAAAlQAAA5gLBAIgHApIgagPgAiIhQIg8gFIgPiXQhqBKgwA/IhugRQBih0BrhKQAPgMAigUIgIhMIAOAJIAyAiIAUANIAVAPIAnAaIghAUIAJBGIALBmQAagdAogmQAjgjAdgXIALAFQAgANAhAKIADAEQgwAvgrAuQgeAjgTAYQgygIg5gGgAoiiAIg4gKIAAgCQgEglgBgvIACgkQg/A2gkAwQg/gOgqgNIAHgKQApg0A5g2QAxgvA1goIAAgjQgBhBgCgfQAcgDAeAAQAYAAAXACIgCA/QArgZAtgWIAQAEQAlAMAkARIAEAHQg/AkhbBAIgeAXQgECAAAAuQAAARAEAcIgpgGg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-81,-52.3,162.1,104.7);
p.frameBounds = [rect];


(lib.body_part_2_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AE0RfQg1gpAAg9QAAguAUgXQAUgXAkAAQAaAAAYAZQALAMAFAKIgHACQgRgRgRgBQgRgBgPAUQgOASAAAaQAAATAMASIAHALQAVAVAhAAQAbAAAVgKQAMgGAKgJQAjggAAhDQAAgagEgYQgWhxh4hSQgvgghUgpQhjgxgYgOQhmg9hShjQhShkgMhtQAXgEAQgKQARgKAMgKQAIgHAHgKQgCAHABAJIAAABQACAjAiBGQAsBZA7A2QA9A1BBAgQBBAfA3AfQBTAtA1ApQAjAcAVAZQA3BBARA3QAMAlAEArQACAUABAVIgBAUQgFA2ghAxQglA2g1AOIgKACQgNADgNAAQguAAgpgggAlMhJIhmApQgPgJgTgEIgDAAIACgDQAHgMAEgNIBpgsQgYg6gHhHQgMh9AdhyIABgFQAGgZAfhaIAGgRQAehYALg4QAbiPhBhfQgOgVgSgSQgwgvgvACQgOABgNAEQgVAIgTATQgYAYAAAdIADANQAFAVANANQASATAWADQAZADALgMQAMgNAAgYIAGgDQAEAKAAAQQABAjgSASQgaAagegCQgegDghggQgrgsAIhCQAJhDAzgiIAIgFQAwgbBAAMQBFAMAuAvQAOAQANAPQAbAhASAjQAbAzAHBUQAHBUgtCXIgEANQgPA3gWA9IgBAEQgWBDgGBOQgFBRAhBeIAEANINGlPIAAAlIATgHIgBAHIABAKItGFNQAQAkAVARQgNgEgNAFQgTAHgFAKIgpANQgTgcgNgWg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-59.2,-115.1,118.5,230.3);
p.frameBounds = [rect];


(lib.body_part_2_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AnUNMQg4gVgZgYQAKgQAKgXIAGgRQAbhKAAhIQAAhBgShsQgRhrgBhDIAAgVIgBhsQgCg/AQhQQAegvAcgyIAPgcQDxhACuiRIAAgBQAaAGBAAdQBtAxA5A7QCpCyA5AtQCYB+C6g5QABBvg/BVQg9BTg8AAIgGgBQg4AGhCgfIACgEIgDADIhaB1QgtA7hNA+QgeAYgaASIgcASIgYAOQgjATg5AOQg4AKgMAEIgwALIgZBjQgDADgHACQgIADgUAAQg8AAhKgWIgkgLIgMgEIgeBNQAAAMgKADQgIADgeAAQglAAg5gVgAoWj0QgLgfAAgjQgqgpgZgcQgwg4gTg0QgYgKgUgMIgHgEQg0gigGhTIAAgTIAEhLQANANAGATQAIAcApgFQApgFDMhwQADAAAlgNQAqgQASgEIA9gMQggEJhrDxQgdBBgfA5QgPgNgKgcgAkcoqQAih3AVh9IAGgtIAMgBQBDgEBAgQQAVA3gTBxQAZBpgZBpQAgAsgNAwQimB1i2A2QBIiYAzizg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-78.9,-86.5,158,173.1);
p.frameBounds = [rect];


(lib.body_part_2_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("EAO6AnEIANgpQAZhaAAh5QAAiVhDi9IgviDQgVhFAAgvQAAgzAQguIATAHQAABRA3BYQATAeBoCEQBTBqAmBUQA4B3AACHQAAA9gXBbgEAANAnEQgshtAAhgQAAiMBAh5QArhQBlhwQBvh9AphOQAohNARhVQAShUgkiZQgliYgCg/QgEg+AYg9QAYg+BchXQgZAigQAqQgWA8AAA/QAABvAfBhQAWBBAvBXQA3BkAOAfQAfBMAABKQAAAggvBGQgcArhLBoQiWDdAACpQAAB2A7CWgEgTeAnEIAAljQBggUA4gTQBggeAvgsQAvgrARhLQAQhBAAh8QAAhwAlhwQAzibBhgkQAmgPCggiQCdghA8gXQBmgqAbhjQAQg7gFiWQAEhuBwhjQBshhCGAQQh4AWg6BEQg3BCAAByQAAA9AVBaQAWBZAAAoQAABxhoBpQhsBriDAJQiWAKhWBvQhPBnAACYQAAAlAPBLQAPBMAAAjQAABog0BGQgzBGiEBJQg/AjhwA6QggAUgSAWgAzeItQCThaC8BNQD4BkCxjLQCVirDOAsQA/AOAsAzIApAzIhGgdQgqgQgpAAQhXgBhIA/QgjAdhTBrQhJBeg8ApQhYA+h1AAQg3AAhkgUQhigUhBAAQhpAAhIBGgAjPkBQg1g9hXgVQgrgKgzAAQg5AAg8AKQhUAPhYAhQhRAegiAKQhCARhEABQiVAAhxhqIgFgEIAAm/QAfArAoAoQBWBXBsAxQBxA1BygBID9gKQCigIBbBPQA1AtAcBKQALAcAHAeQARBFgOBGQgbhMgigngAhYqFQhSiDiigyQijgyhMgjQhhgtg3g4Qg7g9gbhZQgbhcAAiOQAAg+AIh5QAHh3AAg/QAAibgYhYQgrieiAhgIiFhdIhhhGIAAhOIHPAAQBMB3AaBRQAiBsARCmIATEAQACAYgCBzQgDB0AFBNQASECBpBuQA2A5BwBFQB7BNApAmQA7A2AjBeQAZBKADBKQgQg0gmg9gAjl2UQhXhTAAh4QAAg7AchJQANgjAxhmQBai+AAiDQAAg1geipIgKg4IDHAAQATBoAAB8QAACFgqBpQgdBJhBBXQhNBogRAfQgrBPAABVQAAA/AhBCQAWArAdAgQgogRgqgpg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-124.7,-250,249.5,500);
p.frameBounds = [rect];


(lib.body_part_2_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFCC").s().p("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");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-172.7,-201.4,345.6,402.9);
p.frameBounds = [rect];


(lib.body_part_2_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF66CC").s().p("AnQckQg5gfg1g7Qg6hDgehGQgHAlgRAmQgVAvgdAjIAJgmQALgxAAgpQAAgqgMgfQgJgYgig6QgQgag+g3IgOgMIABgVQAAgVgCgUQgFgqgLgmQgSg3g2hAQgWgagjgbIgDgKQgOg0AAhHQAAgLALhlIABgMQANhxAAgcQAAiCg6h3IAjgUIAlgWQBIgqATgIIAPgFQAugQA3gQIAIgCIAagHQAmgMAqgUQAYgLAYgOQAGBSA0AiIAHAFQAGA8glBlQgaBHgYArIgRA3QgtCPAABrQAABhAxBdQAeA5BLBdQBMBfAYAtQAfA5AFA4IgKgPQgyhDhkhEIgJgGQgGA4AAAKQAACoBFCGQAgA/AoAtQgMgFgMgHgARINAQApg1AAhLQAAhrhOg5QghgYiLg3Qh3gvg1g8QhOhZAAihQAAgWACgWQhagygohZQgXg1gGhDQgDgYAAgaQAAg9AlhKQAVgqA8hcQA5hXAYgyQAkhPAAhGQAAg9gWgsQgFgJgcgnQg4gggTg6QgngggXg0QgNgegNgzIgWhWQgfhpg+g3QhShIiggWIgBAAQgDANgHANQgJARgJAJIAAAAIABABQAgAqAYAzIAJASQA3B+gCCMQgCB9gdB5QgLAHgLAMIgLANQgChDgDgwQhdiqhZgzIgXALQhYAohBAZIgfhGQgbg8gSghQARAyAPBHIALA2QgrAQggAHQg8AOhFAMIgQhDQgUhVgUgjIAMB3IAIBKQhQANhaALIhNAIQgFgigFgrQgKhdAAg+QgXCHgGBmQhNAGgyAAIglAAIgBgOQAAgqAGhKIABgPQgXA8gOA/IgEAUQgfgCgbgEQheBmAMDvIAYAvQgogbgMAAIgGAAQgZACgTAPQgXATgCAeIAAAFQAAARAGARQANAhApAdQAvAhA5AIQAsCEBUBmQATAXAUAVIAgAfIAAArIm1CsQgxhIgag1QgKgWgJgXQgXg6gLg+QgNhDAAhGIABguQgfBtAABKIAAADQAABBARA0IAGAQQASAuAkAtQhHglghhGQgKgUgGgWQgMgpgGglQgIg2ADgsQAGhLAbiJQAciIAAgaQAAhLgahHQgQgrgphMQgphNgPgqQgahGAAhKQAAiBBfh5QAYgeAagXQBVhNBmAAQA+AAAPADQAVAEAcALIABAAQAVgLAYAAQAgAAAdAaIAMAMIABABQCHhlC6AAQAWAABIAQIAlAJIA1gjQBEgqBKgQQA7gNA+ADQBhAIBVAnIAAgBQAKgRASgQQAjgfAlAAQATAAARAFIABAAQA2goBDgcQBvguB0AAQDhAABBCqQAYA9AFBaQABAUAAB3QAABpBUBQIARAPQAyApB3BIQCCBOA3A+QBBBJAPBfQAFAdAAAeQAAAfgIAiIABAHQAHA0AAATQAAA+gQA4QgLApgUAlQgeA3g7BDIgQARIgVAWQhFBKgPAUIgLAPIACALQAMA2AxAdQA3AjBYAAQBGAABPggQBPgfAlAAQBLAAA0A6QAyA6AABLQAAAbgYAwQgNg/gwgoQg3gthQAAQgZAAglAOIhJAdQhuAqhmAAIgUAAQAqAUBVAdQBsAlAvArQBGBDAAB6QAABCgMAiQgHATgSAfQACgSAAgWQAAh7hFhSQgkgqghgOQAXA0AABCQAABOgNAuQgLAogXAfQgGAjgSAlQgNAdgVAdQgdAoggAZIAUgWgA18z2IgFARQgHAhAAAdQAAB+BIBdQAUAbAuA2IAGAHQgMg4AAg/QAAiQAwiEIAPgiIACgGIgDAFQgLgGgKgNQgMgOgFgSQhSAWg+BJgAy+C+QgWgdgTgbIGpinQADAUAOAMQAJAFAIACIAHABQAFAAAtgJIAigIQgDANAAAIIAAACQhHAxgwAaQgZAOgTAHIhVAhIgrAIQgqAHgiAJQg0ANghAPIglARIgRgVg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-162.7,-184,325.6,368.1);
p.frameBounds = [rect];


(lib.body_part_2_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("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");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-250,-250,500,500);
p.frameBounds = [rect];


(lib.body_part_1_10_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AiXGOQg/gjgxgkQgvghgkgfQgVgUgRgSQg3g8gig/QAQgKAugCQAhgDAHgcQAJgigkgOQAJgCAFgEQAJgFAFgRQAJgjgdgLIABAAQAHgIADgLQAEgPgSgTQgSgRgVgHQgZgGgTADQgWADgeAPQAAgPADgPQgEgaAAgbIAAAAQABhuBFhLIAKgKQA3g1BSgPQAfgGAkAAQBvAABjA6QAUAMAPAMQAQgMAUgMQBjg6BvAAQAwAAApAKIAAABQAwAMAmAbQASANARARIAEAEQBGBLAABuIAAAKQgBAWgCAVQADAVAAAYIAAAIQgYgIg4ABQgTAAgGACQgPAHAAAXQAAANAUARQAXAUAaAAQAGAAAWAOQgFgBgHgBQgcABgeAJQgqAMAAAbQAAAOAKANQAIAKAKAEQgHACgGAEQgSALAAAVQAAATAMAJQALAJAZABIADABQgZAlghAkIgPAQQhvBwkDB9QhSgohFgog");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-53,-47.8,106.1,95.7);
p.frameBounds = [rect];


(lib.body_part_1_9_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("ABvdnQh8gZhMhxQhAhggGhnQAkAgAvAhQAyAjA9AkQBEAnBUAoQEDh8BvhxQgCBLgbBAQgXA1gmAtQgfAlglAaQhFAzhXALQgbAEgdAAQgoAAgkgHgAl2xbQhAhugQg7Qg3jKgGixQgGiagkhUQAZAKAmAbQBQA6BJBtQBHBsBADSQA0CnAUCXQhKAFgqAZIgxAdQgigsgphFgACwwvQgfiUAJiUQAKiOA1iAIAchBQAdAZAeAxQAtBKAhBcQAOAnAkAnQgGA0gKA0QgaCDg0BtQhWguhMAPg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55.8,-190.2,111.6,380.5);
p.frameBounds = [rect];


(lib.body_part_1_8_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AqoCEQATguAdgqQBRh5CJg8QB+g4CFgtQDQgyDKACQDQABCNBCQA0BIAgB+QhnhZiLgIQAUA9AbAkQhoAHhxhtQBSBvgvB/QgwiNhIgcQgSBLAUCXQgrgRgZhkQgqBCAKBoQhJhSgJhkQhDBghrA9QAQh0gdhWQg1BUhSA4IB5gTIALA5QiPgFhyAYQAhgeAngPQAyhKAahKQhxBFh6B+QA/iUBhhNQixBUiMDnQgPg6APhhgAFXAvQCBgnCSAvQiCAGiMAsg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-68.8,-28.7,137.7,57.5);
p.frameBounds = [rect];


(lib.body_part_1_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AI2PgIgGgEQgUgMgNgCIgDgBQgZgBgLgJQgMgJAAgTQAAgVASgLQAGgEAHgCQgKgEgIgKQgKgNAAgOQAAgaAqgOQAegKAcAAQAHAAAFABQgWgOgGAAQgaAAgXgUQgUgRAAgNQAAgXAPgHQAGgCATAAQA4AAAYAHIAAgIQAAgYgDgVQACgVABgWQAXgLANAVQAMASAAAYIAAAGQgBAbAJAXQAJAXAFAfIAHAJQAUA8giBWQggA4gwAFIgLABQgEAAgQgJgAn5PDQgPgQgPgrQgTg4AahDQgBgsAfg5QALgUALgPQAQgVAPgMIAAAAQAAAbAEAaQgDAPAAAQQAegQAWgDQATgDAZAHQAVAGASASQASASgEAPQgDALgHAIIgBAAQAdALgJAjQgFARgJAHQgFAEgJACQAkAOgJAiQgHAdghACQguACgQAKQgTAPgSAJQgiATgZAAQgLAAgJgEgAnFDkQhzgUhFhNIgWgbQgJgMgJgOIgFgIQgKgTgKgUIgCgFQgVgrgRg3QgihwgbjGQgHg1gCg0IAAgZQAJhHAbhAQgPBhAPA6QCLjnCyhWQhhBPg/CUQB6h+BxhFQgaBKgyBKQgoAPggAeQBxgYCQAFIgMg5Ih4ATQBSg4A1hWQAdBYgQB0QBrg9BFhgQAJBkBJBSQgKhoAohCQAZBkArARQgUiXAShNQBIAcAvCPQAwiBhThvQBxBtBpgHQgbgkgUg9QCLAIBnBZQghh+gzhIQC1BVBKC+QARA9AJBCIABAGQAXCuAABvIAAAYQgDCLgsBWIgCAEIgFALIgCADIgDAFIgPAVQgtA7hOAlIgBABQhoAyhsAPIhrANIgaADQhIAIivAWQh7AQhUANIg9AJQgqAHgtAAQg6AAg/gLgAD3rcIAFA6QCLgsCDgGQhQgahKAAQg+AAg7ASg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-81.3,-100.1,162.8,200.3);
p.frameBounds = [rect];


(lib.body_part_1_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF99FF").s().p("EgEGAl2IgggEIhcgPQgngHgggTIgJgGQgZh3AxhwQAhhKA8gpQgVhugDgwIgDg+IAFhqIgBghIgGgzQgIgzgPhGQgeiNAAhxQAAhZAWhXQARgJAUgPQAiA/A3A8QARATAVATQAFBnBABgQBMBxB9AZIgBAQIgCAmQAAAhAEApQADAeAFAiQALBSAAAjQAAAvgKBUIgIBGQAZAXAYAjQBFBkAACHIgBAYQhPAjguALQgnAKg0AEQggADgjAAQhNAAgugGgEAHFAl1QgYgCgZgDQgjgFgjgHQg2gMgjgMQgegLgGgKQgOgXAAhMQAAggAGgfIABgEQgHhCgajGQgdjVAAgeIACgUIAHhBIAHg8QBYgMBFgyQAkgaAfglQAmguAXg0QAbhBADhKIAOgQQAhgkAaglQANACATAMIAHAEIANA2QATBeAABfQAAA2gEAsQgDAegGAaIgXByIgJAvIgCAJIgBAEQgBAHAMBAQANCHgfBnIgDAIQBFAQA0AtQBhBUAAChQAAAKgEAoIgBANQgiANgqAMQgyAOgsAIQg5AKguAAIgsgBgAJmRcQAvgFAgg4QAihWgTg8IgHgJQgGgfgJgXQgJgXACgbIAAgGQgBgYgLgSQgNgVgYALIAAgKQAAhthGhMIgEgEQgQgRgTgNQBtAoBZBNQBTBIAlBmQAtB+gpBWQgpBVgpAWQgpAVgoAFIgIAAQgjAAgXgdgApsPRQgkg4AAg6QAAg8Ahg2QA4hgDbh3IgKAJQhGBLAABuQgQAMgPAVQgLAPgLAUQggA5ACAsQgbBDATA4QAPArAPAQQhVgfguhHgABAIGQhig7huAAQgkAAggAGQATgJAJgGQAVgOAAgmIgEg7QBUgNB7gQQCvgWBHgIIAagDIAAAFQgCAaACAlQABAmARATQARAUBYAwQgpgLgwAAQhuAAhkA7QgUALgQAMQgQgMgUgLgAtchdQhHjUAAj2QAAkQB0jrQBojTCkhaQiCjKgVjFIgklOQgNh1gZg1Qgag0gWg1QgXg0BIgGQBIgHBFAYQBuAmBWBjQClC/BKDwQAaBWAOBZIAjDAQA7gUA7AKQgShYAAhXQAAkGAyh8QAIgRAIgPQAxhVBVAAQALAAA9AbQA9AcAZAAQATAAAmgKQAlgKANAAQAKAAAKADQBfBeAABtIgFBQQAABCASAhQARAhAAAWQAAAUgJAPQgQAWgkAAQgiAAgtgbQgKAngSAxQgVA7gXAwQA4AVBFAwIAeAWQBUBCBFBYQDtEuAIFnQAEDCgvCqQgnCMhKB6IAGgLIACgEQArhUADiLIABgYQAAhvgYiuIgBgGQgJhCgQg9QhLi+i0hVQiOhCjPgBQjIgCjTAyQiEAth/A4QiJA8hRB7QgcAqgTAuQgcBAgJBHIABAZQACA0AHA1QAaDGAjBuQAQA3AVAtIADAFQAJAUALATIAFAIQAIAOAKAMQibiAg/i5gApa/kQAGCxA3DKQAQA7BBBuQAoBEAiAtIAxgdQAqgZBLgGQgViXgzinQhAjRhIhsQhJhthQg7QglgbgZgJQAjBUAGCagAD711QA0htAaiEQAKgzAGg0QgkgogOgmQghhdgthJQgegxgcgaIgcBBQg2CBgJCNQgKCVAfCUQASgEATAAQA8AABBAjg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-93.2,-242.8,186.5,485.7);
p.frameBounds = [rect];


(lib.body_part_1_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("A17OPIhxh1ICcgwIBNiOIBcCGICfAdIhiCAIAWCgIiZg0IiTBGgAUlJJIiOAbIAoiLIhFh/ICSgFIBjhpIAxCIICDA+IhzBZIgSCPgAVygdQhFhEAAhhQAAhhBFhEQBFhFBgAAQBiAABEBFQAiAiARAqIgLgMQgxgyhHAAQhIAAgyAyQgyAzAABHQAABHAyAyQAyAyBIAAQAhAAAegLQg/AzhWAAQhgAAhFhDgA5EpfIirixIDvhJIB3jXICMDJID1ArIiXDEIAgDyIjrhOIjhBrg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-177.6,-107.3,355.3,214.8);
p.frameBounds = [rect];


(lib.body_part_1_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AeoSNIgMgLQhAg/gshQQgthQAghWQAHgUAPgNQBOhFBkAkQAPAGANAJQAVAPATARQAUgRAVgPQANgJAOgGQBlgkBOBFQAOANAHATIABABQAgBWgtBQQgxBXhIBDQg/A7hIAvQhHgvhAg7gEgiMAIjQhBg8gdgfQhehpAAhzQAAg2AogkQAngjA4AAQA3AAA/AuQAQALAOANQAOgNAPgLQBAguA2AAQA4AAAnAjQAoAkAAA2QAABzheBpQgcAfhBA8Qg+A5ghAjQghgjg+g5gANXvmQgpglgSgUQg6hBAAhIQAAgiAZgWQAYgWAjAAQAiAAAnAdIATAOIASgOQAogdAiAAQAjAAAYAWQAZAWAAAiQAABIg7BBQgRAUgpAlQgnAkgUAVQgVgVgmgkg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-237.7,-127.1,475.5,254.3);
p.frameBounds = [rect];


(lib.body_part_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("Af4THQgYgYAAgkQAAgiAYgZQAZgZAjABQAjgBAYAZQAZAZAAAiQAAAkgZAYQgYAZgjAAQgjAAgZgZgAf4QHQgYgZAAgjQAAgjAYgZQAZgYAjAAQAjAAAYAYQAZAZAAAjQAAAjgZAZQgYAYgjAAQgjAAgZgYgAf4NGQgYgZAAgiQAAgkAYgYQAZgYAjgBQAjABAYAYQAZAYAAAkQAAAigZAZQgYAYgjABQgjgBgZgYgAf4KGQgYgZAAgjQAAgjAYgYQAZgZAjAAQAjAAAYAZQAZAYAAAjQAAAjgZAZQgYAYgjAAQgjAAgZgYgEghuAIlQgZgYAAgkQAAgiAZgZQAYgYAjgBQAjABAZAYQAYAZAAAiQAAAkgYAYQgZAYgjABQgjgBgYgYgAf4HFQgYgZAAgiQAAgkAYgYQAZgZAjAAQAjAAAYAZQAZAYAAAkQAAAigZAZQgYAZgjgBQgjABgZgZgEghuAFnQgZgZAAgjQAAgjAZgYQAYgZAjAAQAjAAAZAZQAYAYAAAjQAAAjgYAZQgZAYgjAAQgjAAgYgYgAf4EFQgYgZAAgjQAAgjAYgYQAZgZAjAAQAjAAAYAZQAZAYAAAjQAAAjgZAZQgYAYgjAAQgjAAgZgYgAX6DdQgYgYAAgkQAAgjAYgYQAZgYAjAAQAjAAAYAYQAZAYAAAjQAAAkgZAYQgYAYgjAAQgjAAgZgYgEghuACoQgZgZAAgjQAAgiAZgZQAYgZAjABQAjgBAZAZQAYAZAAAiQAAAjgYAZQgZAYgjAAQgjAAgYgYgAf4BEQgYgYAAgkQAAghAYgYQAZgYAjAAQAjAAAYAYQAZAYAAAhQAAAkgZAYQgYAYgjAAQgjAAgZgYgAX6AdQgYgZAAggQAAgkAYgYQAZgZAjAAQAjAAAYAZQAZAYAAAkQAAAggZAZQgYAZgjAAQgjAAgZgZgEghugAUQgZgZAAgjQAAgjAZgZQAYgYAjAAQAjAAAZAYQAYAZAAAjQAAAjgYAZQgZAWgjAAQgjAAgYgWgAf4h7QgYgYAAgjQAAgjAYgZQAZgYAjAAQAjAAAYAYQAZAZAAAjQAAAjgZAYQgYAZgjAAQgjAAgZgZgAX6ihQgYgYAAgkQAAgiAYgZQAZgZAjAAQAjAAAYAZQAZAZAAAiQAAAkgZAYQgYAZgjAAQgjAAgZgZgEghugDTQgZgZAAgiQAAgkAZgYQAYgZAjAAQAjAAAZAZQAYAYAAAkQAAAigYAZQgZAZgjgBQgjABgYgZgAf4k7QgYgYAAgkQAAgiAYgZQAZgZAjABQAjgBAYAZQAZAZAAAiQAAAkgZAYQgYAZgjAAQgjAAgZgZgAX6lhQgYgYAAgkQAAgjAYgYQAZgYAjAAQAjAAAYAYQAZAYAAAjQAAAkgZAYQgYAYgjAAQgjAAgZgYgA17mFQgZgZAAgjQAAgjAZgZQAYgYAjAAQAjAAAZAYQAYAZAAAjQAAAjgYAZQgZAYgjAAQgjAAgYgYgEghugGSQgZgYAAgjQAAgjAZgZQAYgYAjAAQAjAAAZAYQAYAZAAAjQAAAjgYAYQgZAZgjAAQgjAAgYgZgAf4n8QgYgYAAgjQAAgjAYgZQAZgYAjAAQAjAAAYAYQAZAZAAAjQAAAjgZAYQgYAZgjAAQgjAAgZgZgAX6ohQgYgZAAgiQAAgkAYgYQAZgZAjAAQAjAAAYAZQAZAYAAAkQAAAigZAZQgYAZgjgBQgjABgZgZgA17pEQgZgZAAgiQAAgkAZgYQAYgZAjAAQAjAAAZAZQAYAYAAAkQAAAigYAZQgZAZgjgBQgjABgYgZgEghugJQQgZgYAAgkQAAgiAZgZQAYgYAjgBQAjABAZAYQAYAZAAAiQAAAkgYAYQgZAYgjABQgjgBgYgYgAf4q8QgYgYAAgkQAAgiAYgZQAZgYAjgBQAjABAYAYQAZAZAAAiQAAAkgZAYQgYAYgjABQgjgBgZgYgAX6rhQgYgYAAgkQAAgiAYgZQAZgZAjAAQAjAAAYAZQAZAZAAAiQAAAkgZAYQgYAZgjAAQgjAAgZgZgA17sDQgZgYAAgjQAAgjAZgZQAYgYAjAAQAjAAAZAYQAYAZAAAjQAAAjgYAYQgZAZgjAAQgjAAgYgZgEghugMOQgZgZAAgjQAAgjAZgYQAYgZAjAAQAjAAAZAZQAYAYAAAjQAAAjgYAZQgZAYgjAAQgjAAgYgYgANctDQgYgYAAgkQAAgiAYgZQAZgYAjgBQAjABAYAYQAZAZAAAiQAAAkgZAYQgYAYgjABQgjgBgZgYgAf4t8QgYgZAAgjQAAgjAYgZQAZgYAjAAQAjAAAYAYQAZAZAAAjQAAAjgZAZQgYAYgjAAQgjAAgZgYgAX6uhQgYgYAAgkQAAgjAYgYQAZgYAjAAQAjAAAYAYQAZAYAAAjQAAAkgZAYQgYAYgjAAQgjAAgZgYgA17vBQgZgYAAgkQAAgiAZgZQAYgYAjgBQAjABAZAYQAYAZAAAiQAAAkgYAYQgZAYgjABQgjgBgYgYgEghugPNQgZgZAAgjQAAgiAZgZQAYgZAjABQAjgBAZAZQAYAZAAAiQAAAjgYAZQgZAYgjAAQgjAAgYgYgANcwBQgYgZAAgjQAAgjAYgYQAZgZAjAAQAjAAAYAZQAZAYAAAjQAAAjgZAZQgYAYgjAAQgjAAgZgYgAf4w9QgYgZAAgiQAAgkAYgYQAZgZAjAAQAjAAAYAZQAZAYAAAkQAAAigZAZQgYAZgjgBQgjABgZgZgAX6xhQgYgZAAgiQAAgkAYgYIAIgHIBoAAIAHAHQAZAYAAAkQAAAigZAZQgYAZgjgBQgjABgZgZgA17x/QgZgZAAgjQAAgTAIgRICZAAQAHARAAATQAAAjgYAZQgZAYgjAAQgjAAgYgYgEghugSLQgZgZAAgjQAAgMADgMICiAAQADAMAAAMQAAAjgYAZQgZAYgjAAQgjAAgYgYgANczAQgNgNgGgSICeAAQgGASgOANQgYAYgjAAQgjAAgZgYg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-218.4,-124.8,436.9,249.6);
p.frameBounds = [rect];


(lib.body_part_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("EgnDAI8IAAiLQBniKC/BQQAKADAJAIQgCgZAAgdQAAhEAOg6QgOACgXgBQh3AAhThQQhQhLAAhhQgBh3A/hIIASgUQBAg7BTAAQBIgBA8AcQAhAPAUATQAIgVAOgTQA2hOBYglQArgRAvgIQA/gNA8AbQAiAQAeAVQAUgZAbgXQBmhaBzAAQBOAAAtAtIAGAHIAJgGQBDgpBDAAQBxAABcA8QBMAyAgBMQAngPAugBQBuAAA5BMIAJAKQAOgLAUgKQAtgYAtAAQAKAAAzAQIAEACIAGAzIACAgIgGBqIAEA/QACAtAVBuQg8ApggBKQgyBwAZB3IAJAHQAhASAmAHIBcAPIAhAFQAtAFBNAAQAkAAAfgCQAygEApgLQAugLBPgjIABgXQAAiHhEhlQgZgjgZgXIAIhGQAKhSAAguQAAgkgLhSQgFgigDgdQgDgqAAghIABgmIABgQQAjAHAoAAQAdAAAcgDIgHA7IgIBCIgBAUQgBAdAdDTQAbDGAGBCIgBAFQgFAeAAAgQgBBMAOAXQAHALAdAKQAjAMA2AMQAjAIAjAEQAZAEAYABIAsACQAuAAA6gLQArgIAygOQAqgLAigOIABgMQAFgogBgLQAAihhhhTQg0guhFgQIADgIQAghlgOiGQgMhAABgIIABgDIACgJIAJgwIAXhyQAGgaADgeQBOgvA+AAQBGAABNAsQArAYAdAeQBHgmBQABQB2AABUBKQAeAbASAcIAKgFQAtgZAgAAQBIAAA+AkQATAJAQANQAOhfBShSQBthvCaAAQClAABzBrQAxAuAiA6IAPAAQAzAAAwANIAAOXg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-250,-57.2,500,114.5);
p.frameBounds = [rect];


(lib.body_part_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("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AYgYQAZgYAAgkQAAgigZgZQgYgYgjgBQgjABgYAYgAX782QgYAYAAAjQAAAjAYAZQAZAYAjAAQAjAAAYgYQAZgZAAgjQAAgjgZgYQgYgZgjAAQgjAAgZAZgA169ZQgZAYAAAjQAAAjAZAYQAYAZAkAAQAiAAAZgZQAZgYgBgjQABgjgZgYQgZgZgiAAQgkAAgYAZgEghtgdmQgZAZAAAjQAAAjAZAZQAYAYAkAAQAiAAAZgYQAZgZgBgjQABgjgZgZQgZgYgiAAQgkAAgYAYgAf6/SQgZAZAAAjQAAAjAZAZQAYAYAjAAQAjAAAYgYQAZgZAAgjQAAgjgZgZQgYgYgjAAQgjAAgYAYgAX7/3QgYAZAAAjQAAAjAYAZQAZAYAjAAQAjAAAYgYQAZgZAAgjQAAgjgZgZQgYgYgjAAQgjAAgZAYgEgV6ggYQgZAZAAAiQAAAkAZAYQAYAZAkAAQAiAAAZgZQAZgYgBgkQABgigZgZQgZgZgiABQgkgBgYAZgEghtggkQgZAYAAAkQAAAiAZAZQAYAZAkgBQAiABAZgZQAZgZgBgiQABgkgZgYQgZgYgiAAQgkAAgYAYgEANeghZQgZAZAAAjQAAAjAZAZQAYAYAjAAQAjAAAYgYQAZgZAAgjQAAgjgZgZQgYgYgjAAQgjAAgYAYgEAf6giSQgZAYAAAkQAAAiAZAZQAYAZAjgBQAjABAYgZQAZgZAAgiQAAgkgZgYQgYgZgjAAQgjAAgYAZgEAX7gi3QgYAZAAAjQAAAjAYAYQAZAZAjAAQAjAAAYgZQAZgYAAgjQAAgjgZgZQgYgYgjAAQgjAAgZAYgEgV6gjXQgZAZAAAjQAAAjAZAZQAYAYAkAAQAiAAAZgYQAZgZgBgjQABgjgZgZQgZgYgiAAQgkAAgYAYgEghtgjjQgZAZAAAjQAAAjAZAYQAYAZAkAAQAiAAAZgZQAZgYgBgjQABgjgZgZQgZgYgiAAQgkAAgYAYgEANegkXQgZAYAAAkQAAAiAZAZQAYAZAjgBQAjABAYgZQAZgZAAgiQAAgkgZgYQgYgYgjAAQgjAAgYAYgEAf6glSQgZAYAAAjQAAAjAZAZQAYAYAjAAQAjAAAYgYQAZgZAAgjQAAgjgZgYQgYgZgjAAQgjAAgYAZg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-250,-243,500,486.1);
p.frameBounds = [rect];


(lib.body_location_1_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.location_1_4_img();
	this.instance.setTransform(-165,-145);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-165,-145,330,290);
p.frameBounds = [rect];


(lib.body_location_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.location_1_3_img();
	this.instance.setTransform(-165,-145);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-165,-145,330,290);
p.frameBounds = [rect];


(lib.body_location_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.location_1_2_img();
	this.instance.setTransform(-165,-145);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-165,-145,330,290);
p.frameBounds = [rect];


(lib.body_location_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.location_1_1_img();
	this.instance.setTransform(-165,-145);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-165,-145,330,290);
p.frameBounds = [rect];


(lib.body_location_0_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.location_0_4_img();
	this.instance.setTransform(-165,-145);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-165,-145,330,290);
p.frameBounds = [rect];


(lib.body_location_0_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.location_0_3_img();
	this.instance.setTransform(-165,-145);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-165,-145,330,290);
p.frameBounds = [rect];


(lib.body_location_0_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.location_0_2_img();
	this.instance.setTransform(-165,-145);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-165,-145,330,290);
p.frameBounds = [rect];


(lib.body_location_0_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.location_0_1_img();
	this.instance.setTransform(-165,-145);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-165,-145,330,290);
p.frameBounds = [rect];


(lib.bg_title_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.bg_title_img();
	this.instance.setTransform(-190,-170);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-190,-170,380,340);
p.frameBounds = [rect];


(lib.bg_photo_container_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.bg_photo_container_img();
	this.instance.setTransform(-270,-270);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-270,-270,540,540);
p.frameBounds = [rect];


(lib.bg_panel_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.bg_panel_img();
	this.instance.setTransform(-70,-230);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-230,140,460);
p.frameBounds = [rect];


(lib.curtain_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.curtain_3_img();
	this.instance.setTransform(-300,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-300,-300,600,600);
p.frameBounds = [rect];


(lib.curtain_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("EhdvAu4MAAAhdvMC7eAAAMAAABdvg");
	this.shape.setTransform(600,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,1200,600);
p.frameBounds = [rect];


(lib.copyright_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.copyright_img();
	this.instance.setTransform(-250,-150);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-250,-150,500,300);
p.frameBounds = [rect];


(lib.copyright_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.498)").s().p("EhduAu4MAAAhdvMC7dAAAMAAABdvg");
	this.shape.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.sound_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.sound_2_img();
	this.instance.setTransform(-50,-50);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect];


(lib.sound_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.sound_1_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.remove_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// bg
	this.instance = new lib.remove_1_img();
	this.instance.setTransform(-30,-30,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-30,60,60);
p.frameBounds = [rect, null];


(lib.play_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.play_1_img();
	this.instance.setTransform(-95,-95);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.photo_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.photo_2_img();
	this.instance.setTransform(-25,-25,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-25,-25,50,50);
p.frameBounds = [rect];


(lib.photo_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.photo_1_img();
	this.instance.setTransform(-30,-30,0.4,0.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-30,60,60);
p.frameBounds = [rect];


(lib.photo_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.bg_large_buttons_img();
	this.instance.setTransform(-80,-80,0.842,0.842);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect];


(lib.more_games_15_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_19_img();
	this.instance.setTransform(-0.4,-0.2,0.26,0.26);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-0.4,-0.2,8.1,8);
p.frameBounds = [rect];


(lib.more_games_14_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_18_img();
	this.instance.setTransform(0,0.1,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0.1,16.6,27.4);
p.frameBounds = [rect];


(lib.more_games_13_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_17_img();
	this.instance.setTransform(-0.1,-0.1,0.24,0.24);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-0.1,-0.1,23.8,24);
p.frameBounds = [rect];


(lib.more_games_12_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.more_games_1_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,50,50);
p.frameBounds = [rect];


(lib.more_games_11_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_16_img();
	this.instance.setTransform(2.7,-7.5,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(2.7,-7.5,41.1,43.2);
p.frameBounds = [rect];


(lib.more_games_10_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_6_img();
	this.instance.setTransform(-69.8,-64.1,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-69.8,-64.1,139.7,128.2);
p.frameBounds = [rect];


(lib.more_games_9_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.more_games_15_img();
	this.instance.setTransform(0,0,0.822,0.822);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,82.2,60);
p.frameBounds = [rect];


(lib.more_games_8_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.more_games_14_img();
	this.instance.setTransform(0.3,0.1,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0.3,0.1,49.7,67.7);
p.frameBounds = [rect];


(lib.more_games_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_13_img();
	this.instance.setTransform(0.1,-0.1,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0.1,-0.1,7.2,7.9);
p.frameBounds = [rect];


(lib.more_games_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_10_img();
	this.instance.setTransform(0,1.5,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,1.5,133.9,135.4);
p.frameBounds = [rect];


(lib.more_games_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_9_img();
	this.instance.setTransform(0.1,-0.1,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0.1,-0.1,133.9,114.5);
p.frameBounds = [rect];


(lib.more_games_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_8_img();
	this.instance.setTransform(-0.1,0,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-0.1,0,134.7,95.1);
p.frameBounds = [rect];


(lib.more_games_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_7_img();
	this.instance.setTransform(-0.3,0,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-0.3,0,134.7,123.1);
p.frameBounds = [rect];


(lib.logotype_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.logotype_img();
	this.instance.setTransform(-170,-40);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A4CGPQihABAAigIAAnfQAAigChABMAwFAAAQChgBAACgIAAHfQAACgihgBg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-170,-40,340,80);
p.frameBounds = [rect];


(lib.logo_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.logo_1_img();
	this.instance.setTransform(-110,-40);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("At5GPQhWABg+g+Qg9g9AAhYIAAl5QAAhYA9g9QA+g+BWABIbzAAQBWgBA+A+QA9A9AABYIAAF5QAABYg9A9Qg+A+hWgBg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-110,-40,220,80);
p.frameBounds = [rect];


(lib.instruction_1_mc_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.instruction_1_img();
	this.instance.setTransform(-95,-95);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.full_screen_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.full_screen_2_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.full_screen_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.full_screen_1_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.free_games_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.free_games_2_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.free_games_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.free_games_1_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.Cursor = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{"default":0});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("Aj2D3QhnhnAAiQQAAiPBnhnQBnhnCPAAQCQAABnBnQBnBnAACPQAACQhnBnQhnBniQAAQiPAAhnhng");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35,-35,70,70);
p.frameBounds = [rect];


(lib.credits_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.credits_1_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.bg_small_buttons_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.bg_small_buttons_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.bg_large_buttons_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.bg_large_buttons_img();
	this.instance.setTransform(-95,-95);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.beam_light_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
		this.mouseChildren = false;
		this.mouseEnabled = false;
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(255,255,255,0)","rgba(255,255,255,0.298)","rgba(255,255,255,0)"],[0.024,0.494,0.984],-75.1,0,74.9,0).s().p("EgLsAnEMAAAhOHIXZAAMAAABOHg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75,-250,150,500);
p.frameBounds = [rect];


(lib.back_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.back_2_img();
	this.instance.setTransform(-70,-50);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-50,140,100);
p.frameBounds = [rect];


(lib.back_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.back_1_img();
	this.instance.setTransform(-70,-50);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-50,140,100);
p.frameBounds = [rect];


(lib.preloader_16_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.preloader_13_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({scaleX:1.25,scaleY:1.25,x:-10},5).to({x:10},10).to({scaleX:1,scaleY:1,x:0},5).wait(41));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-46,-60,96,120);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-50.3,-63,100.8,126), new cjs.Rectangle(-54.5,-66,105.6,132), new cjs.Rectangle(-58.8,-69,110.4,138), new cjs.Rectangle(-63.2,-72,115.2,144), new cjs.Rectangle(-67.5,-75,120,150), new cjs.Rectangle(-65.4,-75,120,150), new cjs.Rectangle(-63.4,-75,120,150), new cjs.Rectangle(-61.4,-75,120,150), new cjs.Rectangle(-59.5,-75,120,150), new cjs.Rectangle(-57.5,-75,120,150), new cjs.Rectangle(-55.5,-75,120,150), new cjs.Rectangle(-53.5,-75,120,150), new cjs.Rectangle(-51.5,-75,120,150), new cjs.Rectangle(-49.5,-75,120,150), new cjs.Rectangle(-47.5,-75,120,150), new cjs.Rectangle(-47.2,-72,115.2,144), new cjs.Rectangle(-47,-69,110.4,138), new cjs.Rectangle(-46.7,-66,105.6,132), new cjs.Rectangle(-46.4,-63,100.8,126), rect=new cjs.Rectangle(-46,-60,96,120), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.preloader_14_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.preloader_16_mc();
	this.instance.setTransform(8,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.preloader_15_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,284.7,284.7);
p.frameBounds = [rect];


(lib.preloader_12_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.preloader_14_mc();
	this.instance.setTransform(0,0.1,0.462,0.462,0,0,0,0,0.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// shadow
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.098)").s().p("AntHuQjOjNAAkhQAAkgDOjOQAygyA5gmQCph1DZAAQDaAACqB1QA4AmAzAyQDMDOABEgQgBEhjMDNQjODOkhAAQkgAAjNjOg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// bg
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(255,255,255,0.008)").s().p("Ap7J8QkHkIgBl0QABlzEHkIQBChBBHgxQDbiWEXAAQEYAADbCWQBIAxBBBBQEIEIAAFzQAAF0kIEIQkHEHl1ABQlzgBkIkHg");

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180,180);
p.frameBounds = [rect];


(lib.preloader_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_99 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(99).call(this.frame_99).wait(1));

	// decor
	this.instance = new lib.preloader_18_mc();
	this.instance.setTransform(130,32,0.4,0.4);

	this.instance_1 = new lib.preloader_18_mc();
	this.instance_1.setTransform(130,-2,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(100));

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AAVCVIgVgYIgUAYIxtAAQg7gBgqgrQgrgqgCg8IAAgFQACg8ArgqQAqgrA7gCIRtAAIAUAaIAVgaIRtAAQA7ACArArQAqAqACA8IAAAFQgCA8gqAqQgrArg7ABg");
	mask.setTransform(130,15);

	// shadow
	this.instance_2 = new lib.preloader_10_mc();

	this.instance_2.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(100));

	// animation
	this.instance_3 = new lib.preloader_7_mc();
	this.instance_3.setTransform(0,0,0.003,1);

	this.instance_3.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({scaleX:1},99).wait(1));

	// bg
	this.instance_4 = new lib.preloader_8_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(100));

	// shadow
	this.instance_5 = new lib.preloader_11_mc();
	this.instance_5.setTransform(-20,-20);
	this.instance_5.alpha = 0.102;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(100));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,70);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.preloader_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.preloader_2_mc();
	this.instance.setTransform(-525,0);

	this.instance_1 = new lib.preloader_2_mc();
	this.instance_1.setTransform(-455,0);

	this.instance_2 = new lib.preloader_2_mc();
	this.instance_2.setTransform(-385,0);

	this.instance_3 = new lib.preloader_2_mc();
	this.instance_3.setTransform(-315,0);

	this.instance_4 = new lib.preloader_2_mc();
	this.instance_4.setTransform(-245,0);

	this.instance_5 = new lib.preloader_2_mc();
	this.instance_5.setTransform(-105.5,0);

	this.instance_6 = new lib.preloader_2_mc();
	this.instance_6.setTransform(-175,0);

	this.instance_7 = new lib.preloader_2_mc();
	this.instance_7.setTransform(525,0);

	this.instance_8 = new lib.preloader_2_mc();
	this.instance_8.setTransform(455,0);

	this.instance_9 = new lib.preloader_2_mc();
	this.instance_9.setTransform(385,0);

	this.instance_10 = new lib.preloader_2_mc();
	this.instance_10.setTransform(315,0);

	this.instance_11 = new lib.preloader_2_mc();
	this.instance_11.setTransform(245,0);

	this.instance_12 = new lib.preloader_2_mc();
	this.instance_12.setTransform(175,0);

	this.instance_13 = new lib.preloader_2_mc();
	this.instance_13.setTransform(105,0);

	this.instance_14 = new lib.preloader_2_mc();
	this.instance_14.setTransform(35,0);

	this.instance_15 = new lib.preloader_2_mc();
	this.instance_15.setTransform(-35,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-555,-23,1110,46.1);
p.frameBounds = [rect];


(lib.preloader_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.preloader_2_mc();
	this.instance.setTransform(-560,0);

	this.instance_1 = new lib.preloader_2_mc();
	this.instance_1.setTransform(-490,0);

	this.instance_2 = new lib.preloader_2_mc();
	this.instance_2.setTransform(-420,0);

	this.instance_3 = new lib.preloader_2_mc();
	this.instance_3.setTransform(-350,0);

	this.instance_4 = new lib.preloader_2_mc();
	this.instance_4.setTransform(-280,0);

	this.instance_5 = new lib.preloader_2_mc();
	this.instance_5.setTransform(-210,0);

	this.instance_6 = new lib.preloader_2_mc();
	this.instance_6.setTransform(-140,0);

	this.instance_7 = new lib.preloader_2_mc();
	this.instance_7.setTransform(-70,0);

	this.instance_8 = new lib.preloader_2_mc();
	this.instance_8.setTransform(560,0);

	this.instance_9 = new lib.preloader_2_mc();
	this.instance_9.setTransform(490,0);

	this.instance_10 = new lib.preloader_2_mc();
	this.instance_10.setTransform(420,0);

	this.instance_11 = new lib.preloader_2_mc();
	this.instance_11.setTransform(350,0);

	this.instance_12 = new lib.preloader_2_mc();
	this.instance_12.setTransform(280,0);

	this.instance_13 = new lib.preloader_2_mc();
	this.instance_13.setTransform(210,0);

	this.instance_14 = new lib.preloader_2_mc();
	this.instance_14.setTransform(140,0);

	this.instance_15 = new lib.preloader_2_mc();
	this.instance_15.setTransform(70,0);

	this.instance_16 = new lib.preloader_2_mc();
	this.instance_16.setTransform(0,0.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-590,-23,1180,46.1);
p.frameBounds = [rect];


(lib.preloader_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.preloader_4_mc();
	this.instance.setTransform(400,50);
	this.instance.alpha = 0.199;

	this.instance_1 = new lib.preloader_4_mc();
	this.instance_1.setTransform(400,550);
	this.instance_1.alpha = 0.199;

	this.instance_2 = new lib.preloader_3_mc();
	this.instance_2.setTransform(400,500);
	this.instance_2.alpha = 0.148;

	this.instance_3 = new lib.preloader_3_mc();
	this.instance_3.setTransform(400,100);
	this.instance_3.alpha = 0.148;

	this.instance_4 = new lib.preloader_4_mc();
	this.instance_4.setTransform(400,450);
	this.instance_4.alpha = 0.102;

	this.instance_5 = new lib.preloader_4_mc();
	this.instance_5.setTransform(400,150);
	this.instance_5.alpha = 0.102;

	this.instance_6 = new lib.preloader_3_mc();
	this.instance_6.setTransform(400,400);
	this.instance_6.alpha = 0.051;

	this.instance_7 = new lib.preloader_3_mc();
	this.instance_7.setTransform(400,200);
	this.instance_7.alpha = 0.051;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// graph
	this.instance_8 = new lib.preloader_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.title_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if ((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop("ru");
		}
		else if (lang_str == "de")
		{
			this.body_mc.gotoAndStop("de");
		}
		else if (lang_str == "fr")
		{
			this.body_mc.gotoAndStop("fr");
		}
		else if (lang_str == "es")
		{
			this.body_mc.gotoAndStop("es");
		}
		else if (lang_str == "pt")
		{
			this.body_mc.gotoAndStop("pt");
		}
		else if (lang_str == "tr")
		{
			this.body_mc.gotoAndStop("tr");
		}
		else if (lang_str == "ja")
		{
			this.body_mc.gotoAndStop("ja");
		}
		else
		{
			this.body_mc.gotoAndStop("en");
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.body_title_mc();
	this.body_mc.setTransform(-0.5,-0.5,1,1,0,0,0,-0.5,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-190,-170,380,340);
p.frameBounds = [rect];


(lib.pipet_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// color
	this.color_mc = new lib.pipet_2_mc();
	this.color_mc.setTransform(-20,20,1,1,44.9);
	this.color_mc.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.color_mc).wait(1));

	// graph
	this.instance = new lib.pipet_img();
	this.instance.setTransform(-40,-40,0.8,0.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-40,80,80);
p.frameBounds = [rect];


(lib.part_4_12_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AnGFpIgEhJQAAg6AOgmQAKgZAQgQQASgSAUgFQANgDAOADQATAFAOAPQAhAhgDAvQgBANgDAMQAMgDANgBQAvgDAhAhQAPAPAFASQADAPgDAMQgFAUgSASQgQAQgYAKQgmAPg7gBIhJgEQgnAAgWAJQAJgWAAgngAg0DeIh0hRIgkgaQhZhAgpg5Qg3hNAAhfQAAh+A6g5QA5g5BggDQBfgCBJBIQAZAbAVAgQAWggAagbQBKhIBfACQBcADA5A1IAEAEQA6A5AAB+QAABfg3BNQgqA5hYBAQgyAkhnBHQg3AqgjAoQgjgog1gqg");

	// figure
	this.figure_mc = new lib.figure_mc();

	this.figure_mc.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.figure_mc).wait(1));

	// body
	this.body_mc = new lib.body_part_4_12_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-46.4,-42.2,92.9,84.5);
p.frameBounds = [rect];


(lib.part_4_11_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AkcDeIhamkICUgGIAEAKIAKAjQAHAbAIAKQAKAMATANQATANAFAAQASAAAAgUQAAgMgIgQQgKgTgGgMQgIgUgGgXIHSgPIBJG7g");

	// figure
	this.figure_mc = new lib.figure_mc();

	this.figure_mc.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.figure_mc).wait(1));

	// body
	this.body_mc = new lib.body_part_4_11_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-37.5,-22.2,75,44.5);
p.frameBounds = [rect];


(lib.part_4_10_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("ADJQQQgYAAgwgeQgtgcgPgWQgxAegwgaQgZAlgvAUQgsATgeAAQgOAAgEgGQgDgDAAgJQAAgOAMgXQAMgXAAgRIgBgEQgCgNgNgkQgRgsAAg2QAAgrAMgVQAJgSAQAAQANAAA1AmQAwAhAcAsQAZgMAQAAQAhAAAdAWQAZgVA9gtQAlgbAfAAQAPAAANAPQAOARAAAeQAAAhgSAjQgHAOgQAYIAAAAIgDAFIgIAMQAKAWAGArQAFAsgVACgAMyOAQgEgCgEgHQgHgMgCgaQgBgagIgOQgFgIgggbIgEgDQgkgegbgvQgVglgBgYQAAgUANgIQAMgHBAAGQA7AFAtAZQAOgVANgJIAFgDQAcgRAkAGQALgfAfhGQASgpAcgQQANgHASAGQAVAIAPAZQAOAZAEAjIAAAJQABAVgDArQATAOAbAjQAUAagFAOQgCAFgEACIgSAKQgUAMg5gCQg1gBgYgLQgcAyg4ACIgCARQgGAkgZAhIgJAMQgYAcgXANQgIAFgFAAIgFgBgAt4M2QgFgBgEgDIgOgPQgRgRgNg3QgMgzAEgaQg3gPgRg1IgXADQgiABgigOIgOgGQgigQgSgSQgKgJABgHQABgFAGgFQAKgLAYgIQAZgIAMgMQAHgHATgpQATgrAngnQAegeAXgGQATgGALALQAKAJALA/IAAABQAKA6gLAyQAXAIAMALIAEADQAYAXAEAkQAhADBLAMQAsAHAXAWQAKALgBATQgDAXgUAUQgXAXgmANIgCABQgUAGgpAHQgJAXgaAjQgUAZgOAAIgBAAgAvsItIARgNIgDgDIgOAQgAhtiqQgTgHgXgOIghgVIAag/QAPAHAMADQApALBVAAQBmAABsgQIA4gKQA+gMA1gQIAAAGQAAAagEAXQgBAGAGASQAFAPALAXIAAACIABAAIgrANIgQAEQgeAHgfAGQhaAPhiAAQh7AAhIgagAoAqJQgFgXgBgcQgCgSAAgTQAAgSACgMQgIADgIAAQgXAAgCgdIgxgMIgegHIgMgDQgogLAAgQQAAgQAdgYQAggbAEgKIAKg1QAGggAYAAQAYAAAgAuIAOAXQAOAXALAaIgKAEIALgBQAdACAAAeIAAAEQBCgDAqAfQAWARAIASQAAANgVAbQgXAfgaAOQgGADgVAGQgNAEgFAKQgZAvgFAJQgLAQgLAAQgOAAgJgtgAIUq0IgGgOQgWgzgNgRQgTgYgmgOQghgMAAgCQAAgMAjgeQAQgOAJgMIgZgeIgLgMQgpgxgSgUIAAgKIACgYIANAAQAVAJAwAYQAeAQANgBQAYgCAXAGQAaAGAAAKIgNAWQgNAUgHANIAFAQIAAALIgBAMIgBAEIAAAAQASAUAHAcQAJAjADAcIAAASQAAAQgBANQgBALgDAKQgFAZgKAAQgJAAgMgXgAkUsSIAUgTQBKhCBXAAQAuAABCAYQBEAXAFAAQAWgTAcgTQA3gnA+AAQA1AAApAYIAHAMQANAWAMAdIgOgIQgkgTggAAQhEAAg5AeQgtAYgSAeIgCADQgigXgjgJQg/gShRAAQhTAAg9AhQg8AggzBFQAhhDAwgxg");

	// figure
	this.figure_mc = new lib.figure_mc();

	this.figure_mc.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.figure_mc).wait(1));

	// body
	this.body_mc = new lib.body_part_4_10_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-118.8,-104,237.7,208.1);
p.frameBounds = [rect];


(lib.part_4_9_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("ANFJ/IABgGIAEgfQADgdAAgbQAAiyhhi3QhMiPhNgvQgEglgOggQgVATgdABQgkgBgbggIgCgCQgSgYgEgbQgWANgUAAQgHAAgHgBQgXgGgRgUQgTgYgFgkQgMAFgMAAQgTgBgOgGQgFAMgMALQgWAVgfAAQgYAAgWgOIgJgHQgMgKgHgMQgeANghAAQgrAAgbgmIgEgFQgPgXgEgWQgKAEgLABQACAHAAAJQAAAggeAjQgfAjgdAAQgFAAgWgHIgXgIQgJAUgPAPIgKAJQgaASgjABQgsgBgdgiQgLgOgGgRQgHgQgBgTIgCAAQgbAAgVgMQgOgJgHgNQgJAHgKAFQAFADADAEQAKALAAATQAAASgKAUQgPAegcAAIgPgHQgEAZgNAWIgFAIQgTAZgfAEQgRApgHAkQg+A2g8ByQhhC3AACyQAAAbADAdIAEAfIABAGIALAkQgNgZgLggIgHgWIgVh0QgEgqAAgxIAAgIIAAgTQADg4ALg3QAFgXAHgYQAMgsATgrQAlhVAog8QgdgEgUgUQgQgQgGgVQgDgNAAgOQAAgJAEgNQgYgDgPgQQgKgKgEgLQgEgKAAgKQAAgUAGgJQAHgMARgFIgRgfQgSgdAAgXQAAg/AhglQAhgmA6AAQAWABAcAPQADgOALgPQAWgdAmAAQALAAAJADQARAFAMAOQAMAPAGAWQARgGAXgBQgCgJAAgMQAAgkAbghQAfgiArgBQAlAAAfARQAEgaAWgXQAeggAqgBQAJAAASAHQAOAEAKAFQANgDAVAAQA/AAAbAwQASAeAAAqIAAAEQASADAUALQACgiAagdQAeggAogBIABAAIANADQAJgcAYgXQAlglA1ABQASAAARAEQAhALAaAgQAaAiADAnQAoAEAbAoIAHAMQAFgHAIgHQAhghAkAAQAVABAVAJIAIAFQAIgLAMgKQAkgfAzAAQA9AAAoAoQAmAlAAAxQAAAIgIAbIgJAaQALAIALAPQAUAcAAAYQAAATgFAPQgIAdgWAXQgSARgSAIQALAGAEADQAXATAAAfQAAAdgZAgIgFAEQgKANgLAIQAsA7AoBSIASAoQALAYAJAaQATA4AKA7QAIA1AAA2QAAB3gZBYIgHAWQgLAggNAZIALgkg");

	// figure
	this.figure_mc = new lib.figure_mc();

	this.figure_mc.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.figure_mc).wait(1));

	// body
	this.body_mc = new lib.body_part_4_9_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-88.3,-67.6,176.6,135.2);
p.frameBounds = [rect];


(lib.part_4_8_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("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");

	// figure
	this.figure_mc = new lib.figure_mc();

	this.figure_mc.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.figure_mc).wait(1));

	// body
	this.body_mc = new lib.body_part_4_8_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-135.9,-121,271.9,242.2);
p.frameBounds = [rect];


(lib.part_4_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AvIJxQgghiAAhrQAAh3Aih+QAUhJAkg/QAagsAkgqQAEALAJAKQAQAPAXAEQgEALAAAJQAAAOAEAMQAFAWAQAQQAUATAeAFQgpA+glBVQgSArgNAsQgHAXgEAYQgMA2gCA5IgBATIAAAIQAAAwAFArIAVB0QgQgFgUAAQgXAAgSAKQgggegZhNgAOSLSQgUAAgQAFQAahYAAh3QAAg2gJg1QgJg7gUg4QgJgagKgYIgSgoQgphVgsg6QALgJALgMIAEgFQAagfAAgbQAAgfgXgTQgEgEgMgGQATgHARgSQAXgWAIgdQANARAVAfQApA9AgA3IAPAeQAVAzAPBHQATBZAABzQAABygPBRQgQBQgZBXQgOgFgRAAgAgCGZIgMgWQgJAggYAXQgdAbglAAQgqAAgng3QgFAQgNAMQgWAUgiAAQgwAAgngaIgHAFQgbAVghAAQgsAAglgZQgdgTgZgkQg1hMAAhhQAAgeAHgfQAHgmAQgpQAfgEAUgaIAFgHQANgWADgXIAQAHQAcAAAOgeQAKgUAAgSQAAgTgJgMQgEgEgEgCQAKgGAIgGQAHANAPAJQAVAMAaAAIADAAQABATAGAQQAGAQAMAOQAcAhAsAAQAjAAAagQIAKgJQAQgPAJgUIAWAIQAWAHAFAAQAeAAAegjQAegjAAghQAAgIgBgHQAKgBAKgFQAEAXANAWIAFAGQAdAmAqAAQAhAAAegNQAHAMAMAKIAKAHQAVAOAZAAQAfAAAWgVQAMgLAFgNQAOAHASAAQANAAAMgEQAEAkATAYQARAUAXADQAHACAIAAQAUAAAWgLQAEAZASAXIACADQAaAgAkAAQAeAAAUgUQAOAhAFAlQABAQAAARQAABngqBcIgFAKQgYAwgcAWQgWARgZAAQgaAAgXgWQgVgWgDgfIgDAFQgpBGgxAAQgpAAgggtQgOgUgIgYQgGAXgJAYQgdBIg2AAQhMAAgnhGgAoxliQgMgOgQgFQgGgXAAgUQAAhRA/gvQA1goBEAAQAfAAApAIIACAAIAAgKQAAg8A8grQA8gqBUAAQCQAAAuBKIABABQAhgSAjAAQA9AAAkAlQAUgSAGgDQAngaAyAAQBkAABBBLQA6BCAABOQgGAngGAWQgVgKgVAAQgkAAghAhQgHAHgFAHIgIgMQgbgogogEQgCgngbgiQgZgggigLQgQgFgTAAQg0AAgmAlQgXAXgJAbIgOgCIAAAAQgoABgfAgQgaAdgCAiQgTgLgTgDIAAgEQAAgqgRgfQgbgvg/AAQgWAAgNADQgJgGgOgEQgSgGgJAAQgrAAgeAhQgVAXgFAaQgegRglAAQgsAAgeAjQgcAgAAAlQAAALADAKQgXABgRAGQgGgWgNgPg");
	mask.setTransform(-2.1,-3.7);

	// figure
	this.figure_mc = new lib.figure_mc();

	this.figure_mc.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.figure_mc).wait(1));

	// body
	this.body_mc = new lib.body_part_4_7_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-102.2,-76.9,200.3,146.6);
p.frameBounds = [rect];


(lib.part_4_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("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");

	// figure
	this.figure_mc = new lib.figure_mc();

	this.figure_mc.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.figure_mc).wait(1));

	// body
	this.body_mc = new lib.body_part_4_6_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-134.7,-204.7,269.6,409.5);
p.frameBounds = [rect];


(lib.part_4_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AAAONQhSBIhxAAQh/AAhZhZQhZhZAAh/QAAh+BZhaQARgQATgOQgrgaglgmQh4h4AAiqQAAioB4h5QAtgtA1gcQgXhFAAhOQAAi6CAiFIAGgGQCHiGC8AAQCHAABrBEQAcgpAlgkQCfigDhAAQDQAACXCHIAAZZQgoAIgrAAQhfAAhPgmQghCHhpBpQiYCYjWAAQjXAAiXiYgAAfCTQgTAEgRATQgQAQgJAYQgPAnABA5IADBKQAAAngIAVQAVgIAlAAIBKADQA6ACAmgPQAYgKAQgQQATgSAFgUQADgNgEgOQgEgTgPgPQghgggwADQgMAAgMADQADgMAAgMQAEgwghggQgPgPgTgFIgNgBQgHAAgHABgADpmSQhfADg6A5Qg6A5AAB9QAABgA3BLQAqA7BYBAIAlAaIB0BRQA3ApAjApQAjgpA3gpQBmhHAygkQBZhAApg7QA3hLAAhgQAAh9g6g5IgDgEQg5g1hdgDQhfgDhJBJQgbAagVAgQgWgggagaQhHhGhbAAIgHAAgAtfDvQgrgqAAg9QAAg8ArgqQAqgpA8AAQA8AAArApQAqAqAAA8QAAA9gqAqQgrAqg8AAQg8AAgqgqgAwUhFQglgkAAg0QAAg0AlglQAlglA0AAQA0AAAkAlQAlAlAAA0QAAA0glAkQgkAlg0AAQg0AAglglgAxWmXQgQgQAAgWQAAgVAQgQQAPgPAWAAQAVAAAQAPQAPAQAAAVQAAAWgPAQQgQAPgVAAQgWAAgPgPg");

	// figure
	this.figure_mc = new lib.figure_mc();

	this.figure_mc.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.figure_mc).wait(1));

	// body
	this.body_mc = new lib.body_part_4_5_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-112.7,-106.2,225.5,212.4);
p.frameBounds = [rect];


(lib.part_4_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("A8BMZQhkgmhfg/QghgVgggYQgWgRgUgRQhGg6g0hAIAAmbIAKAGQBhBAArAoQAgAeA/BLIA3BCQCRCwBFCrQAUAyAVBGQg3gGhMgdgA7JCwQh4gDiPgrQh1gkhkg7IAAhiQAkgEATAAQDTAABWA8IACABQBWA8AkAwQAjAygBAYgAQdgHQAqkTBFjdIDahjIi9AMQASg0AUgwIABgCIgGAAQgqAAheAjQg3AUg7AbQguAWgxAZQjjB4iTCIIgBgNIABgIQAIgmBDh6QAzhbAyhFQAng2AngoQAsgtAugoIVXAAQjEBUjLB+IgLAGQhaA4hSA8QgfAVgdAXIgTigIgzDXQjeCziiDSQgtA5gpA9QAIg9AJg5gEgipgIcQAYgLAZgJQBwgqBtAAIAUAAQhDA7gwCVIgDAKIASgEQBXiFBrhKQBuALBfAlIAXAKQBrAuAuA2QgkAag1AiQhfA7hvAyIgZALQhWAlhkAbQhZAZhjAQIhHAMg");

	// figure
	this.figure_mc = new lib.figure_mc();

	this.figure_mc.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.figure_mc).wait(1));

	// body
	this.body_mc = new lib.body_part_4_4_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-221.8,-82.8,443.8,165.7);
p.frameBounds = [rect];


(lib.part_4_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AuSQrIAAyoIADgkQADg8AGg0QAKhsAThLQAOg2AVgzIHDAAIhGmmIAYgPQBig7B2gJIQfBfIACABIAGAAIAPACIA2AFIAAfug");

	// figure
	this.figure_mc = new lib.figure_mc();

	this.figure_mc.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.figure_mc).wait(1));

	// body
	this.body_mc = new lib.body_part_4_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-91.5,-106.7,183,213.5);
p.frameBounds = [rect];


(lib.part_4_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AK7TOQAbitANioIAEg1QAIAFAKABQAPAAAJgLQALgKAAgOQACAKAIAIQAEAEAFACQAHAEAIAAQAPAAAKgKIAGgIQABAOAJAJQAKALAPAAQAPAAAJgLIAHgIQACAJAHAGQAKAKAPAAQAOAAALgKQAKgKAAgPIAAgHQACAFAEAFQALAKAOAAQAPAAAKgKQAKgKAAgPIAAgHQAKAKAPAAQAOAAALgKQAKgKAAgPQAAgHgDgHIAEAEQAKALAPgBQAOABAKgLQALgKgBgOQAAgIgCgGIAEADQAKALAOAAQAPAAAKgLQAKgKAAgOQAEAHAFAFQALALAPAAQAOAAAKgLQAKgJABgNIAFAHQALALAOAAQAOAAALgLQAKgKAAgOIgBgGIABAAQAKALAPAAQAPAAAKgLQAKgKAAgOQAAgJgEgHQAKAJAOABQAPAAAKgLQAKgKAAgOQAAgMgGgJQAJAHAMAAQAPAAAJgLQALgKAAgOQAAgNgJgKQAJAFALAAQAOABAKgLIABgBIAFAAIAALDgAijTOIAgh6QARg8A8hOIAAADQgBAPALAKQAKAKAPAAQAOAAAIgKQAEgFADgEIAAACQAAAOAKALQAKAKAPAAQAPAAAKgKQAFgFADgHQAAAOAKAJIAHAHQAIAEAKAAQAOAAAKgLQAKgJAAgNQAAAOALAKQAKALAOAAQAPAAAKgLQAKgKAAgMQADAGAFAGQALALAPgBQAOABAKgLQALgKAAgOIAAgCQACAGAEADQALALAOAAQAOAAALgLQAEgEAEgHIAOAIQgyBcgdCLgA4vTOMAAAgmbIAJAAQCQAABNB5QA7BcAABwQABBKgsBcQBFADAtA5QAnA0AAA+QAAApgOA2IAAABIAEAAQA1gBAiAoQAUAZAIAgQARgRAZgOQAsgZAogBQBQAAAmBCQAcAvAKBYIAKgDQAdgIAKAAQBPAAAmArQAOAQAKAaIilB+QgLg/gKgJQgLgLgTAFQgXAHgfAeQgmAngTAoQgTAqgIAHQgMAMgYAIQgYAIgLALQgFAFgBAFQgBAHAJAJQATASAhAQIAPAGQAiAOAigBIjBCZQgEA3AyBHIhXA6QgJASAAAKQAAAPALAKIABABQAJAJAOAAQAJAAAGgCQgJALAAAOQAAAPAKAJQALALAPAAQAJAAAHgEQgDAHAAAHQAAAPAKAJQALALAOAAQALAAAIgFQgDAGAAAIQAAAPAKAJQAKALAPAAQAKAAAIgFQgCAGAAAHQAAAPAKAKQAKAKAPAAQAOAAAKgKQABACAAAGQAAAPALAKQAKAKAOAAQAPAAAKgKQAFgGADgFQAAAJAEAHIAGAHQAKALAPAAQAOAAALgLQAIgHAEgLQADAGAFAEQAKALAPAAQANAAAKgKIgBAIQAAAOAKAKQALALAOAAQAOAAAKgJQgHAJABALQgBAOAKAKQALALAPAAQAOAAAKgLIAEgDQAAALAFAIIAEAFQALALAPAAQAOAAAKgLIAFgFQAGgIAAgKQACAGAFAEQAFAFAGADQAHADAHAAQAHAAAHgDIABAAQAFgDAEgFQALgKAAgOIAAgDQACAEAEAEQAKAKAPAAQAPAAAJgKIgEAbQgUBogiAtQhfB6gqBGgA21kWIACAAIgCAAg");

	// figure
	this.figure_mc = new lib.figure_mc();

	this.figure_mc.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.figure_mc).wait(1));

	// body
	this.body_mc = new lib.body_part_4_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-158.5,-123,317,246);
p.frameBounds = [rect];


(lib.part_4_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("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");

	// figure
	this.figure_mc = new lib.figure_mc();

	this.figure_mc.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.figure_mc).wait(1));

	// body
	this.body_mc = new lib.body_part_4_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-250,-214.7,500,429.4);
p.frameBounds = [rect];


(lib.part_3_10_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AscAeQAcgeA8gpQA4gnBHgSQAdgHAZgCIAWgBQBCAAArAgQArAhgGAiQgFAegbATQgaATgkACQgkABg5gKIgIgBQg0gJghAAQhJAAgzAYQgxAXg/ArQA6hPAVgXgAMzATQgbgKgcgGQgfgEghAAIgPABIhBAFQhCAHgOAAQgvAAgZgXQgUgTAAgdQAAgeAjgWQAggUArAAQA8AAAxAQQAuAPAlAUQAYAKAgAZQAhAYAlBCIg5gag");

	// figure
	this.figure_mc = new lib.figure_mc();

	this.figure_mc.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.figure_mc).wait(1));

	// body
	this.body_mc = new lib.body_part_3_10_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-87.6,-13.2,175.4,26.5);
p.frameBounds = [rect];


(lib.part_3_9_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AHNCnQjHiJAAhyQAAgoANgjQAKggAWgcQAyhBBTAAQA/AABMAwQAlAXApAkQApgkAlgXQBLgwBAAAQBTAAAyBBQAVAcAMAgQAMAjAAAoQAAAkgTAmIgEAIQgoBHhvBRIgZARIgjAYQhFAshcAyQh1hAhPg2gAtUCnQjHiJAAhyQAAgoAMgjQALggAWgcQAyhBBTAAQBAAABLAwQAlAXApAkQApgkAlgXQBLgwBAAAQBTAAAyBBQAWAcALAgQAMAjAAAoQAAByjHCJQhPA2h1BAQh1hAhPg2g");

	// figure
	this.figure_mc = new lib.figure_mc();

	this.figure_mc.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.figure_mc).wait(1));

	// body
	this.body_mc = new lib.body_part_3_9_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-105.2,-28.5,210.5,57.1);
p.frameBounds = [rect];


(lib.part_3_8_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AArDrIgnAAQA2htApg7QBNhsBegdQAAgMAEgMQAOgpA+gsIARgMQBYg5AyAAIAGAAQAoAEAdA0IAFAIQg+AOhIA1QhaBDgTBOQgLAuAFApQhcAwhIAsQg0AggrANQgRAGgNABgAiODEQgsgegogQQgzgVghgeIgMgLIABgQQAAgHgNgeQgWgzhBhDQhShWhRADQADgGAJgQIAMgSQAWgiAggRIABgBQB2AABHBGIAMANQAnAsAGAlIAVgKQAQAVAcAbIBPBNQBiBpAVBtIglAAIgCAQQhUgngXgQg");

	// figure
	this.figure_mc = new lib.figure_mc();

	this.figure_mc.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.figure_mc).wait(1));

	// body
	this.body_mc = new lib.body_part_3_8_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-58.5,-25.9,117.1,52);
p.frameBounds = [rect];


(lib.part_3_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("EAUZAjhQgdgOgNgfQgQgmAkhKQAPgcARgXQAJgLAGgGQAKgCAOADQAcACAfAJQBPAWARAnQANAfgJAfQgKAggcAMQgVAJgZgJQgPgGgMgLQgBARgHAPQgJAYgXAJQgMAFgMAAQgQAAgRgHgEgYaAiaQgZgKgMgbQgHgQgCgTQgOANgQAHQgbALgagKQgegMgMgjQgMgjANgjQARgrBZgdQAigLAfgEQAQgCAKAAIASATQAUAZARAfQAtBRgRArQgOAjggASQgTAKgTAAQgNAAgNgFgAcyeDQgmgcgFhcQgCgjAEggQACgQADgJQAJgHAOgFQAdgOAjgIQBagXAlAcQAeAWAJAkQAIAkgUAbQgQAVgdAGQgRACgTgEQAJARACASQAEAdgQAWQgUAaglADIgHAAQggAAgbgUgEggPAP/QgwgTgZgtQgYguARgrQAOgkAlgRQAXgKAbgCQgTgTgJgXQgQgmAOgkQARgrAxgRQAxgQAwATQA9AYAoB7QAQAwAGAsQADAWAAAOQgKALgRAOQgjAcgsAZQhRAtg3AAQgVAAgRgHgEAgkANmQgdgRgNgmQgHgYgFgyQgEg1gGgUQgDgLgFgIQAKgBALgDQAVgFAvgXQAugVAZgFQAngJAdARQAjAVAIAgQAHAdgQAaQgRAfgcAIQgOAEgaABQANAWAEAOQAGAcgSAfQgPAagcAJQgKADgKAAQgXAAgYgOgAfRzHQgbgGg0gYQg2gagXgGQgMgDgLABQAFgLADgMQAGgYAFg7QAFg5AJgbQAOgrAhgSQAogXAkAKQAgAKARAeQAVAjgIAfQgFAQgNAaQAcAAAQAEQAfAJAUAjQASAegHAgQgKAmgoAWQgWANgcAAQgNAAgOgDgEgjBgZdQgmgkgFgzQgFg0AgghQAbgcApgBQAZgBAaAJQgLgZABgZQgBgpAbgcQAgghA0ADQA0ADAlAkQAvAugKCBQgDAygMAsQgGAUgFAOQgOAGgUAGQgrANgzAGQgeAEgaAAQhTAAgkgjgAQ/92QgWAAgOgCQgJgLgMgTQgXgmgTgvQgvh4Agg6QAYgtAxgSQAxgTAoAXQAhATAMAnQAHAXgBAbQAWgQAYgGQAngLAiATQAoAWALAzQAKAzgZAtQggA6iAAXQgvAKgqAAIgFAAgAtp+8QgYgGg7gFQg5gFgbgJQgrgNgSghQgXgoAKglQAKgfAegSQAjgUAfAIQAQAEAaAOQAAgdAEgQQAJgfAjgUQAegRAgAHQAmAJAWAoQATAhgJAsQgGAcgYA0QgaA1gGAXQgDANABALQgLgFgMgEg");

	// figure
	this.figure_mc = new lib.figure_mc();

	this.figure_mc.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.figure_mc).wait(1));

	// body
	this.body_mc = new lib.body_part_3_7_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-228.5,-228.1,457.2,456.2);
p.frameBounds = [rect];


(lib.part_3_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("EAh2Ak0QgIgGgBgJIgThlIhfgnQgJgEgEgIQgEgJADgIQAEgKAIgEIBbgxIAHhmQABgJAHgHQAGgGAKAAQAKAAAGAHIBLBHIBjgZQAJgCAJAFQAHAEADAJQADAJgEAJIgsBcIA2BYQAFAHgCAKQgCAJgHAFQgIAGgKgBIhlgOIhCBOQgHAHgJACIgDAAQgIAAgGgFgEghmAj+IhSg/IhgAjQgJADgJgDQgIgEgEgJQgEgJADgIIAjhhIg/hSQgGgHABgJQABgKAHgHQAHgGAKABIBmADIA6hVQAFgIAKgCQAJgCAIAFQAJAFACAJIAdBjIBiAcQAJADAFAIQAFAIgDAJQgCAJgHAFIhVA7IADBnQABAJgHAHQgGAHgJABIgDAAQgIAAgGgFgEAidgV1QgJgBgGgHIg8hQIhjAJQgJABgHgGQgIgGgBgJQgBgJAFgHIA5hSIgnhcQgDgIADgJQADgIAIgEQAJgFAIADIBfAdIBMhBQAHgGAJABQAJAAAGAHQAHAGAAAJIACBkIBVAzQAIAEACAKQADAIgFAIQgEAIgIADIhfAhIgWBhQgCAJgIAFQgFAEgGAAIgFgBgApK+YQgJgGgCgLIgUhxIhrgrQgKgFgEgJQgFgKAEgKQADgKAKgFIBlg2IAIh0QACgKAHgHQAIgHALAAQALAAAHAIIBTBPIBvgbQALgDAJAFQAJAFADAKQAEAKgFAKIgyBoIA9BiQAGAJgCAKQgDAKgIAGQgJAHgKgBIhygQIhLBYQgHAIgKABIgEAAQgIAAgHgFg");

	// figure
	this.figure_mc = new lib.figure_mc();

	this.figure_mc.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.figure_mc).wait(1));

	// body
	this.body_mc = new lib.body_part_3_6_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-239.4,-236.1,478.8,472.3);
p.frameBounds = [rect];


(lib.part_3_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("Egi6Af7IEnkiIiRgpIE7jhIhfgZIHlj6Ij/DmICMAeIksDiICHAeIjDGFgAZeWsIhQCHIkTmkIEJC/IBfi/IFyF9IhuEdgA5T3EIh4BLIgykTIibBkIiHmVID1iHIA3EcICHg7IAZEYIB9gtIAAH+gAbM3iIiMgoIC0hzIiqgjIFKkTIEnB3IkYCcIBkBLIjSBaICbBaInvCHg");

	// figure
	this.figure_mc = new lib.figure_mc();

	this.figure_mc.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.figure_mc).wait(1));

	// body
	this.body_mc = new lib.body_part_3_5_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-223.5,-211.8,447.2,423.6);
p.frameBounds = [rect];


(lib.part_3_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("A7kTYQg3gjg0gtQgygsgvg2Qh1iKg5igQguiDgFiQQA6hpBWhLQBWhLBygtIHEiyQApgPApgTQhGAUhXADIiuAAQhmAChCARQijApiTBmQhiBEg+BPQgdAlgUAnQgIghgCgrIgBglQAAhqAZhoQAWhbArhbQAthjBEhhQAZgEAegCQB9gMCnAKQA/AEBYgdQBcgeBVg3QAtgdAmgfQghAMglAJQizAtjUgQQh5gJhoAqQg3AWgyAlQg0AngmAxQgNASgKAQQgEgbgCgRIgBgRQAAhaAniAIAFgQQAcgnAngiQB/hvCdAAQBYAACBAeQCBAeAzAAQBdAABQgcQAfgiAng1QAxhAA4hCQBdhtA0gkQC+iDDrgoQBHgMBSgEQCSgvCdgNQBAgGBAABIAEAAQA/ABA5AEQAlACAjAEQBsAMBUAaQA8ASAvAZQA0AbA2AiIARAGQCZA5CeBlQDnCTDiG7QA5APBNAAQCCAACHggQCIghB5AAQCWAAB6BuIANALIACAKQAQBRAAAmQAABRgZBjQgJAfgKAjQgiBngaAkQgMgwg0g5QgsgwgwgiQg2gjhugcQhjgZhDAAIh/AFQhXACg/gLQiBgYhMhaIAHA0IAWAUQCcCEC/AbQFaAyCbBcQApAYAiAdIAAAKQAAAhgDAgQgOCMhICQQgUAngYAoQg5Bdg9A3QgWAUgUANIADg9QgBjvhmh0QhAhIiKg4Qg0gVhAgTQg/gThEglIA5AsQAgAaAdAaQB2BqA9BtQBfCnANDqQg5BfhEBEIABgXIAGhTQgBkHhWijQgZgxgog3QATAzAmBRQAxCFABC2QAABegNBgIgIAyQgWARgYAPQh+BOiJAAIghgCQA9iAAfhMQA8iXAAiUQAAidg/iXQgYg7gphEQgfg3grg9IgNgSIgtDpIgJgBQgMAAgVAMQAFg6ABg0IAAgBQAEhmgCiTQgpg7gGgJIgMgWIgnAHQgLhIgjhZQg3iKhlicQhaiKhbhjIgdgfIAWAkQA3BZA0BiQAvBZAtD2QASBmAMBVIhZAIIh2AMIgHglIgRhdQAcAFAbALIA6AZQgmhEgggYQghgZgYgKIggiKQhNlEiAizQAnByAmCOQAxC7AcCjQgwgQg9AAQgqAAghAUQgjAWAAAfQAAAcAUATQAZAZAvAAQAOAABCgHIBBgHIAAABQAIA8AFA4QhuAWg7AKQhWANhhAAIhcgDIAAgMQAJiFAAhkQAAjDgkkRIgTiIIgFgjIAAAlQAAFGgjF0IgPCSIh2ALIgiADIgDgiQgNiNAAhEQAAjJAhj7QASiBAVhiQglB4glCVQhZF1gMEeIgvABQiNAAiZgZQhBgLgngJIAHg+IACgRIAIABQA6AKAkgBQAjgCAbgTQAagTAFggQAGghgrghQgrghhCAAIgWABQAQhQAXhUQBDj9BaixIgjAaQi0CIiQC3QhjB9hCDhQgVBKgNA9IAAABIAAABIgHAjIgiABQgbAAgdgDQhVBuhpBVIgCBEIAAAXQAAArADAuQgZgQgPAAQgHAAgGACQgZAHgWAkQgeAvAAA8QAABrAxA6QgOArAAA8QAABtBCBtQA6BdBSAuQgoAgglAZQgugFg1ghQg9gng2hDQh9idAAi/QAAigBXiRQALgRATgaQhRBKgrA1QieDBAADaQAACZBNCIQAUAjAVAfQgqgOg9gmg");

	// figure
	this.figure_mc = new lib.figure_mc();

	this.figure_mc.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.figure_mc).wait(1));

	// body
	this.body_mc = new lib.body_part_3_4_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-234.5,-129.2,469.1,258.5);
p.frameBounds = [rect];


(lib.part_3_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("Ah3OCQhsgCh1hEQhRgwh5hpQhjhXgwgoIkPCZQgMAHgSAAQhQAAg0g0QgngkgehLIgKgcIiQAoQhNh0gfiIQgMg8gGgmQBDgGBig7QBCgpCgh1QB6hcDYg7IAZgGIAJg6Qg3AghHABQg3gBgmgHQgwgLgegaQhOhEAAhHQAAg1Aig3QAXglAggbQANgcAUgbQArg5BFghQgSibDDgZQBRgDBSBWQBABDAWA1QANAeAAAIIAAAQIALALQAhAdAzAVQApAQArAeQAXAQBVAnIACgQIBNAAIAEAZQANgCARgFQApgOA1gfQBHgtBcgvQgFgpALgvQAUhPBZhDQBIg2A+gOQCIAIBDDJIAGAUQAoASAwA9IAOAVQA/AIAfA2QAeA1gBBAQgBBIg1A9QhEBOhhAAQhpAAhRhAIAKBMQAbAOA/APQBHAQAqAAQAtABBagIQBagHAwAAQDrAAB/ApQAYAHAVAKQAPAjABA2QAAA/gXBTQgKAmgMAdQA0AkAmAnQgmBehyBbQg5Atg/AiQg1AcgNABQgHABgFgBIgGgDIhfhAIgGADQgfARhCAyQg+AvgqAUQhCAdhNAAQg0ABgxglIAAgBIgGgEQgtgigUABQgmAAg5AzIhoBdIgWATIgjhJQgXAYgbAXQh6BrhxAbQgmAJglAAIgFAAg");

	// figure
	this.figure_mc = new lib.figure_mc();

	this.figure_mc.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.figure_mc).wait(1));

	// body
	this.body_mc = new lib.body_part_3_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-147.6,-89.8,295.2,179.6);
p.frameBounds = [rect];


(lib.part_3_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("ABRfQIAAioQBzgbB6hrQAbgXAYgYIAjBJIAVgTIBohdQA6gzAlAAQAVAAAtAhIAFAEIAAABQgOAxgfBcQgxCQAAAeQAAAvARAngApsfQQANg+AAgHQAAhHgPgyQgIgegagxQgmhKgOhYICJhNQAxAoBiBWQB5BqBRAvQB1BEBqACIAEAXQALA/AAAgQAAAQgCAZgAhWD7IhPhOQgbgcgRgUIgUAJQgGglgngsIgNgNQhGhEh3AAIgBABQgfARgXAhIgLASIjvgQQhRgFhOggQhPghg4hVQgrhBggiGQhZgYgrguIgFgGQgyg6AAhrQAAg8AegvQAXgkAYgHQAHgCAGAAQAPAAAaAQQgDguAAgrQAAg4ACgjQBohVBWhuQAcADAbAAIAjgBIAGgjIAOABQBAgrAxgXQAygYBJAAQAiAAAzAJIgCARIgGBAQAmAJBCALQCYAZCNAAIAvgBQAMkgBal1QAkiVAkh4QgWBigPCBQgiD7AADJQAABEANCPIAEAiIAfgDIB4gLIAPiUQAjl0AAlGIAFgCIATCIQAkERAADDQAABkgICHIgBAMIBcADQBhAABWgNQA8gKBtgYQgFg4gHg8IAPgCQAgAAAgAHIAQBdIAHAnIB2gMIBZgKQgLhVgThmQgtj2gvhZQg0hig3hZIAIgFQBaBjBaCKQBmCcA2CKQAjBZALBIIAngHIAMAWQAGALApA7QACCTgDBmQgCA1gFA6QAVgMANAAIAIABQAbAFAZAnIAFAIIAEAIQAVApAAAyQAABrgyA6IgFAGQgaAcgsAUQgbANgjAJQghCGgpA/Qg4BVhPAhQhPAghRAFIisAMQgbgugkgHIgGgBIgBAAIAAAAIgBgBIgFgBQgxAAhYA4IgRAMQg5AogQAmQgIAVAAAKQhdAehOBuQgpA6g2BuQgWhthhhqgAFLtuQgtA6AABNQAAB0DHCJQBPA2B1BAQBcgyBFgsIAjgYIAZgRQBvhRAohJIAEgIQATgmAAgkQAAhNgtg6QgyhBhSAAQhAAAhMAwQglAXgpAkQgpgkglgXQhLgwhAAAQhSAAgzBBgAvWtuQgtA6AABNQAAB0DHCJQBPA2B1BAQB1hABPg2QDHiJAAh0QAAhNgtg6QgyhBhSAAQhAAAhMAwQglAXgpAkQgpgkglgXQhLgwhAAAQhSAAgzBBgAuLxZgAuLxZIgOgDQANg/AWhKQBBjhBjh9QCQi3C1iIIAigaQhaCxhDD9QgXBUgQBQQgYACgeAIQhHARg3AnQg9ArgcAeQgUAXg7BPgAJ81SQgdijgxi7QgmiOgmhyQB/CzBNFEIAgCKQgkgUgugPg");

	// figure
	this.figure_mc = new lib.figure_mc();

	this.figure_mc.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.figure_mc).wait(1));

	// body
	this.body_mc = new lib.body_part_3_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-133.8,-200,267.7,400.2);
p.frameBounds = [rect];


(lib.part_3_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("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");

	// figure
	this.figure_mc = new lib.figure_mc();

	this.figure_mc.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.figure_mc).wait(1));

	// body
	this.body_mc = new lib.body_part_3_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-250,-250,500,500);
p.frameBounds = [rect];


(lib.part_2_10_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AsBTHQgQglgFgXQAegFAvgXQBHgkAsgfQAfgWAvgXIAlgRQAhgPA0gNIAwB0IAoBhIglAWIgjAUQhBAjgqAGIiMAWQhCALgQgBIgNABQgagogTgsgAFGLbIgJgPIAGgBQAYgEAZgHQArgWB9hHIAVgMIAkgVQA1gfAtgSQAeAnAVArQAaA5AKA/QAEAbACAdIADAKIgaAHQhAAQhCAEIgNABQgnADgvAJIg9AMQgTAEgqAPQglAOgCAAQgOhagjg9gAi/vhQhygngHhFQgGhGBpg7QBog7CZgOQCagOBzAnQBxAoAGBFQAGBGhoA7QhpA7ibAOQgoAEgkAAQhqAAhTgegAAxzfQh5AMhUAoQhUAoAFAvQADAuBaAZQBbAZB5gMQB7gLBUgoQBTgpgDguQgFgvhagZQg+gQhNAAQgjAAgnADg");

	// figure
	this.figure_mc = new lib.figure_mc();

	this.figure_mc.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.figure_mc).wait(1));

	// body
	this.body_mc = new lib.body_part_2_10_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-79.1,-130.8,158.2,261.6);
p.frameBounds = [rect];


(lib.part_2_9_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AjoHZQgggPgNg2QgMg9AUhLQAUhMAqgvQAqgtAnAKIAEABIBkAaIAUgjQAdg5Adg/QBrjxAgkIQAwgJAngEIgGAtQgVB9giB3QgzCzhICWQgTAngUAmIgPAcQgcAxgcAwQgQBSACA/IABBsg");

	// figure
	this.figure_mc = new lib.figure_mc();

	this.figure_mc.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.figure_mc).wait(1));

	// body
	this.body_mc = new lib.body_part_2_9_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-28.2,-53.7,56.6,107.4);
p.frameBounds = [rect];


(lib.part_2_8_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("ALnGFQC2g1Cmh2IAbAlIABABQiuCSjxBAQAUgmATgngAu7EZQgUgGgogZQgqgagWgIQgTgIgUgBQANgOAHgUQAJgWAJgwQAHgwAJgTQAPghAhgMQAfgOAhANQAhAKAOAgQANAcgIAdQgDAMgIANIgCACIADAAQATAEAQAJQAUANAKAYQAPAggNAhQgMAhghAOQgSAIgTAAQgPAAgPgFgACEmWICwg7IAEBwIgIACQgdAGgjANIgXAKIgUAIIgNAGIgiAOIgSAHg");

	// figure
	this.figure_mc = new lib.figure_mc();

	this.figure_mc.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.figure_mc).wait(1));

	// body
	this.body_mc = new lib.body_part_2_8_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-111.9,-46.6,223.9,93.2);
p.frameBounds = [rect];


(lib.part_2_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("ABbILQgIgfADgZQAKhohLgoIADgDQAYgJAMAAQAtAAAdAbQAZAYAXA2QAGANACAeIAFA9IAAADgAkpFlIAogWQBZgvAzgrIABABQAUAuAhAJIARAFQg1AqgaATQhFAvg/AaIgohTgAKTE3IgCgJQAbgHAAgZIAAgCIAMABQANgBAFgHQAGgGAAgHQAAgHgDgHQAGAFAEAAQAUAAAAgWQAAgNgLgQIgEgDQAOAIANABQAOAAAEgLQADgFAAgRIgCgLIgIgWIgUgqQgkARgxA0QgYAZgUAaQgTAbgQAcQgTgcgsg1QAfhAAsgwQA1g7AxgJQgKgKgJgIQgWgWgOgGQgPgIg1gWQgtgRgVgOIgIgDIADAFQgkAOgtBBQgkAygWA3IhQgrQALgkAdgrQA1hPBPgjIgDgEQgbgmgKgKQgTgTgUgIQAJgDAQgEQANgDAggCQA3BDARASQAQARAlAZQAlAaAnAVQAnAWAlAYQAjAXAYA3QAYA4AAAvQAAAlgZAzQgkBLhAAAQgSAAgIgFgAliDxIgZg0IBWhTIAWgUIi0gpIg8huQBwAeCwAqIAbAGIAWAFIASBOIAEARIgPgEQgmAvgwAvIhRBOIgUgogADkADQgXgLgggLIAHghQAMhEAAg/IgBgUQAWAEAXACQAPgFASgIQADAdAAAlQAAA5gLBAIgHApIgagPgAiIhQIg8gFIgPiXQhqBKgwA/IhugRQBih0BrhKQAPgMAigUIgIhMIAOAJIAyAiIAUANIAVAPIAnAaIghAUIAJBGIALBmQAagdAogmQAjgjAdgXIALAFQAgANAhAKIADAEQgwAvgrAuQgeAjgTAYQgygIg5gGgAoiiAIg4gKIAAgCQgEglgBgvIACgkQg/A2gkAwQg/gOgqgNIAHgKQApg0A5g2QAxgvA1goIAAgjQgBhBgCgfQAcgDAeAAQAYAAAXACIgCA/QArgZAtgWIAQAEQAlAMAkARIAEAHQg/AkhbBAIgeAXQgECAAAAuQAAARAEAcIgpgGg");

	// figure
	this.figure_mc = new lib.figure_mc();

	this.figure_mc.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.figure_mc).wait(1));

	// body
	this.body_mc = new lib.body_part_2_7_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-81,-52.3,162.1,104.7);
p.frameBounds = [rect];


(lib.part_2_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AE0RfQg1gpAAg9QAAguAUgXQAUgXAkAAQAaAAAYAZQALAMAFAKIgHACQgRgRgRgBQgRgBgPAUQgOASAAAaQAAATAMASIAHALQAVAVAhAAQAbAAAVgKQAMgGAKgJQAjggAAhDQAAgagEgYQgWhxh4hSQgvgghUgpQhjgxgYgOQhmg9hShjQhShkgMhtQAXgEAQgKQARgKAMgKQAIgHAHgKQgCAHABAJIAAABQACAjAiBGQAsBZA7A2QA9A1BBAgQBBAfA3AfQBTAtA1ApQAjAcAVAZQA3BBARA3QAMAlAEArQACAUABAVIgBAUQgFA2ghAxQglA2g1AOIgKACQgNADgNAAQguAAgpgggAlMhJIhmApQgPgJgTgEIgDAAIACgDQAHgMAEgNIBpgsQgYg6gHhHQgMh9AdhyIABgFQAGgZAfhaIAGgRQAehYALg4QAbiPhBhfQgOgVgSgSQgwgvgvACQgOABgNAEQgVAIgTATQgYAYAAAdIADANQAFAVANANQASATAWADQAZADALgMQAMgNAAgYIAGgDQAEAKAAAQQABAjgSASQgaAagegCQgegDghggQgrgsAIhCQAJhDAzgiIAIgFQAwgbBAAMQBFAMAuAvQAOAQANAPQAbAhASAjQAbAzAHBUQAHBUgtCXIgEANQgPA3gWA9IgBAEQgWBDgGBOQgFBRAhBeIAEANINGlPIAAAlIATgHIgBAHIABAKItGFNQAQAkAVARQgNgEgNAFQgTAHgFAKIgpANQgTgcgNgWg");

	// figure
	this.figure_mc = new lib.figure_mc();

	this.figure_mc.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.figure_mc).wait(1));

	// body
	this.body_mc = new lib.body_part_2_6_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-59.2,-115.1,118.5,230.3);
p.frameBounds = [rect];


(lib.part_2_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AnUNMQg4gVgZgYQAKgQAKgXIAGgRQAbhKAAhIQAAhBgShsQgRhrgBhDIAAgVIgBhsQgCg/AQhQQAegvAcgyIAPgcQDxhACuiRIAAgBQAaAGBAAdQBtAxA5A7QCpCyA5AtQCYB+C6g5QABBvg/BVQg9BTg8AAIgGgBQg4AGhCgfIACgEIgDADIhaB1QgtA7hNA+QgeAYgaASIgcASIgYAOQgjATg5AOQg4AKgMAEIgwALIgZBjQgDADgHACQgIADgUAAQg8AAhKgWIgkgLIgMgEIgeBNQAAAMgKADQgIADgeAAQglAAg5gVgAoWj0QgLgfAAgjQgqgpgZgcQgwg4gTg0QgYgKgUgMIgHgEQg0gigGhTIAAgTIAEhLQANANAGATQAIAcApgFQApgFDMhwQADAAAlgNQAqgQASgEIA9gMQggEJhrDxQgdBBgfA5QgPgNgKgcgAkcoqQAih3AVh9IAGgtIAMgBQBDgEBAgQQAVA3gTBxQAZBpgZBpQAgAsgNAwQimB1i2A2QBIiYAzizg");

	// figure
	this.figure_mc = new lib.figure_mc();

	this.figure_mc.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.figure_mc).wait(1));

	// body
	this.body_mc = new lib.body_part_2_5_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-78.9,-86.5,158,173.1);
p.frameBounds = [rect];


(lib.part_2_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("EAO6AnEIANgpQAZhaAAh5QAAiVhDi9IgviDQgVhFAAgvQAAgzAQguIATAHQAABRA3BYQATAeBoCEQBTBqAmBUQA4B3AACHQAAA9gXBbgEAANAnEQgshtAAhgQAAiMBAh5QArhQBlhwQBvh9AphOQAohNARhVQAShUgkiZQgliYgCg/QgEg+AYg9QAYg+BchXQgZAigQAqQgWA8AAA/QAABvAfBhQAWBBAvBXQA3BkAOAfQAfBMAABKQAAAggvBGQgcArhLBoQiWDdAACpQAAB2A7CWgEgTeAnEIAAljQBggUA4gTQBggeAvgsQAvgrARhLQAQhBAAh8QAAhwAlhwQAzibBhgkQAmgPCggiQCdghA8gXQBmgqAbhjQAQg7gFiWQAEhuBwhjQBshhCGAQQh4AWg6BEQg3BCAAByQAAA9AVBaQAWBZAAAoQAABxhoBpQhsBriDAJQiWAKhWBvQhPBnAACYQAAAlAPBLQAPBMAAAjQAABog0BGQgzBGiEBJQg/AjhwA6QggAUgSAWgAzeItQCThaC8BNQD4BkCxjLQCVirDOAsQA/AOAsAzIApAzIhGgdQgqgQgpAAQhXgBhIA/QgjAdhTBrQhJBeg8ApQhYA+h1AAQg3AAhkgUQhigUhBAAQhpAAhIBGgAjPkBQg1g9hXgVQgrgKgzAAQg5AAg8AKQhUAPhYAhQhRAegiAKQhCARhEABQiVAAhxhqIgFgEIAAm/QAfArAoAoQBWBXBsAxQBxA1BygBID9gKQCigIBbBPQA1AtAcBKQALAcAHAeQARBFgOBGQgbhMgigngAhYqFQhSiDiigyQijgyhMgjQhhgtg3g4Qg7g9gbhZQgbhcAAiOQAAg+AIh5QAHh3AAg/QAAibgYhYQgrieiAhgIiFhdIhhhGIAAhOIHPAAQBMB3AaBRQAiBsARCmIATEAQACAYgCBzQgDB0AFBNQASECBpBuQA2A5BwBFQB7BNApAmQA7A2AjBeQAZBKADBKQgQg0gmg9gAjl2UQhXhTAAh4QAAg7AchJQANgjAxhmQBai+AAiDQAAg1geipIgKg4IDHAAQATBoAAB8QAACFgqBpQgdBJhBBXQhNBogRAfQgrBPAABVQAAA/AhBCQAWArAdAgQgogRgqgpg");

	// figure
	this.figure_mc = new lib.figure_mc();

	this.figure_mc.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.figure_mc).wait(1));

	// body
	this.body_mc = new lib.body_part_2_4_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-124.7,-250,249.5,500);
p.frameBounds = [rect];


(lib.part_2_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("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");

	// figure
	this.figure_mc = new lib.figure_mc();

	this.figure_mc.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.figure_mc).wait(1));

	// body
	this.body_mc = new lib.body_part_2_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-172.7,-201.4,345.6,402.9);
p.frameBounds = [rect];


(lib.part_2_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AnQckQg5gfg1g7Qg6hDgehGQgHAlgRAmQgVAvgdAjIAJgmQALgxAAgpQAAgqgMgfQgJgYgig6QgQgag+g3IgOgMIABgVQAAgVgCgUQgFgqgLgmQgSg3g2hAQgWgagjgbIgDgKQgOg0AAhHQAAgLALhlIABgMQANhxAAgcQAAiCg6h3IAjgUIAlgWQBIgqATgIIAPgFQAugQA3gQIAIgCIAagHQAmgMAqgUQAYgLAYgOQAGBSA0AiIAHAFQAGA8glBlQgaBHgYArIgRA3QgtCPAABrQAABhAxBdQAeA5BLBdQBMBfAYAtQAfA5AFA4IgKgPQgyhDhkhEIgJgGQgGA4AAAKQAACoBFCGQAgA/AoAtQgMgFgMgHgARINAQApg1AAhLQAAhrhOg5QghgYiLg3Qh3gvg1g8QhOhZAAihQAAgWACgWQhagygohZQgXg1gGhDQgDgYAAgaQAAg9AlhKQAVgqA8hcQA5hXAYgyQAkhPAAhGQAAg9gWgsQgFgJgcgnQg4gggTg6QgngggXg0QgNgegNgzIgWhWQgfhpg+g3QhShIiggWIgBAAQgDANgHANQgJARgJAJIAAAAIABABQAgAqAYAzIAJASQA3B+gCCMQgCB9gdB5QgLAHgLAMIgLANQgChDgDgwQhdiqhZgzIgXALQhYAohBAZIgfhGQgbg8gSghQARAyAPBHIALA2QgrAQggAHQg8AOhFAMIgQhDQgUhVgUgjIAMB3IAIBKQhQANhaALIhNAIQgFgigFgrQgKhdAAg+QgXCHgGBmQhNAGgyAAIglAAIgBgOQAAgqAGhKIABgPQgXA8gOA/IgEAUQgfgCgbgEQheBmAMDvIAYAvQgogbgMAAIgGAAQgZACgTAPQgXATgCAeIAAAFQAAARAGARQANAhApAdQAvAhA5AIQAsCEBUBmQATAXAUAVIAgAfIAAArIm1CsQgxhIgag1QgKgWgJgXQgXg6gLg+QgNhDAAhGIABguQgfBtAABKIAAADQAABBARA0IAGAQQASAuAkAtQhHglghhGQgKgUgGgWQgMgpgGglQgIg2ADgsQAGhLAbiJQAciIAAgaQAAhLgahHQgQgrgphMQgphNgPgqQgahGAAhKQAAiBBfh5QAYgeAagXQBVhNBmAAQA+AAAPADQAVAEAcALIABAAQAVgLAYAAQAgAAAdAaIAMAMIABABQCHhlC6AAQAWAABIAQIAlAJIA1gjQBEgqBKgQQA7gNA+ADQBhAIBVAnIAAgBQAKgRASgQQAjgfAlAAQATAAARAFIABAAQA2goBDgcQBvguB0AAQDhAABBCqQAYA9AFBaQABAUAAB3QAABpBUBQIARAPQAyApB3BIQCCBOA3A+QBBBJAPBfQAFAdAAAeQAAAfgIAiIABAHQAHA0AAATQAAA+gQA4QgLApgUAlQgeA3g7BDIgQARIgVAWQhFBKgPAUIgLAPIACALQAMA2AxAdQA3AjBYAAQBGAABPggQBPgfAlAAQBLAAA0A6QAyA6AABLQAAAbgYAwQgNg/gwgoQg3gthQAAQgZAAglAOIhJAdQhuAqhmAAIgUAAQAqAUBVAdQBsAlAvArQBGBDAAB6QAABCgMAiQgHATgSAfQACgSAAgWQAAh7hFhSQgkgqghgOQAXA0AABCQAABOgNAuQgLAogXAfQgGAjgSAlQgNAdgVAdQgdAoggAZIAUgWgA18z2IgFARQgHAhAAAdQAAB+BIBdQAUAbAuA2IAGAHQgMg4AAg/QAAiQAwiEIAPgiIACgGIgDAFQgLgGgKgNQgMgOgFgSQhSAWg+BJgAy+C+QgWgdgTgbIGpinQADAUAOAMQAJAFAIACIAHABQAFAAAtgJIAigIQgDANAAAIIAAACQhHAxgwAaQgZAOgTAHIhVAhIgrAIQgqAHgiAJQg0ANghAPIglARIgRgVg");

	// figure
	this.figure_mc = new lib.figure_mc();

	this.figure_mc.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.figure_mc).wait(1));

	// body
	this.body_mc = new lib.body_part_2_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-162.7,-184,325.6,368.1);
p.frameBounds = [rect];


(lib.part_2_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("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");

	// figure
	this.figure_mc = new lib.figure_mc();

	this.figure_mc.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.figure_mc).wait(1));

	// body
	this.body_mc = new lib.body_part_2_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-250,-250,500,500);
p.frameBounds = [rect];


(lib.part_1_10_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AiXGOQg/gjgxgkQgvghgkgfQgVgUgRgSQg3g8gig/QAQgKAugCQAhgDAHgcQAJgigkgOQAJgCAFgEQAJgFAFgRQAJgjgdgLIABAAQAHgIADgLQAEgPgSgTQgSgRgVgHQgZgGgTADQgWADgeAPQAAgPADgPQgEgaAAgbIAAAAQABhuBFhLIAKgKQA3g1BSgPQAfgGAkAAQBvAABjA6QAUAMAPAMQAQgMAUgMQBjg6BvAAQAwAAApAKIAAABQAwAMAmAbQASANARARIAEAEQBGBLAABuIAAAKQgBAWgCAVQADAVAAAYIAAAIQgYgIg4ABQgTAAgGACQgPAHAAAXQAAANAUARQAXAUAaAAQAGAAAWAOQgFgBgHgBQgcABgeAJQgqAMAAAbQAAAOAKANQAIAKAKAEQgHACgGAEQgSALAAAVQAAATAMAJQALAJAZABIADABQgZAlghAkIgPAQQhvBwkDB9QhSgohFgog");

	// figure
	this.figure_mc = new lib.figure_mc();

	this.figure_mc.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.figure_mc).wait(1));

	// body
	this.body_mc = new lib.body_part_1_10_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-53,-47.8,106.1,95.7);
p.frameBounds = [rect];


(lib.part_1_9_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("ABvdnQh8gZhMhxQhAhggGhnQAkAgAvAhQAyAjA9AkQBEAnBUAoQEDh8BvhxQgCBLgbBAQgXA1gmAtQgfAlglAaQhFAzhXALQgbAEgdAAQgoAAgkgHgAl2xbQhAhugQg7Qg3jKgGixQgGiagkhUQAZAKAmAbQBQA6BJBtQBHBsBADSQA0CnAUCXQhKAFgqAZIgxAdQgigsgphFgACwwvQgfiUAJiUQAKiOA1iAIAchBQAdAZAeAxQAtBKAhBcQAOAnAkAnQgGA0gKA0QgaCDg0BtQhWguhMAPg");

	// figure
	this.figure_mc = new lib.figure_mc();

	this.figure_mc.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.figure_mc).wait(1));

	// body
	this.body_mc = new lib.body_part_1_9_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55.8,-190.2,111.6,380.5);
p.frameBounds = [rect];


(lib.part_1_8_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AqoCEQATguAdgqQBRh5CJg8QB+g4CFgtQDQgyDKACQDQABCNBCQA0BIAgB+QhnhZiLgIQAUA9AbAkQhoAHhxhtQBSBvgvB/QgwiNhIgcQgSBLAUCXQgrgRgZhkQgqBCAKBoQhJhSgJhkQhDBghrA9QAQh0gdhWQg1BUhSA4IB5gTIALA5QiPgFhyAYQAhgeAngPQAyhKAahKQhxBFh6B+QA/iUBhhNQixBUiMDnQgPg6APhhgAFXAvQCBgnCSAvQiCAGiMAsg");

	// figure
	this.figure_mc = new lib.figure_mc();

	this.figure_mc.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.figure_mc).wait(1));

	// body
	this.body_mc = new lib.body_part_1_8_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-68.8,-28.7,137.7,57.5);
p.frameBounds = [rect];


(lib.part_1_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AI2PgIgGgEQgUgMgNgCIgDgBQgZgBgLgJQgMgJAAgTQAAgVASgLQAGgEAHgCQgKgEgIgKQgKgNAAgOQAAgaAqgOQAegKAcAAQAHAAAFABQgWgOgGAAQgaAAgXgUQgUgRAAgNQAAgXAPgHQAGgCATAAQA4AAAYAHIAAgIQAAgYgDgVQACgVABgWQAXgLANAVQAMASAAAYIAAAGQgBAbAJAXQAJAXAFAfIAHAJQAUA8giBWQggA4gwAFIgLABQgEAAgQgJgAn5PDQgPgQgPgrQgTg4AahDQgBgsAfg5QALgUALgPQAQgVAPgMIAAAAQAAAbAEAaQgDAPAAAQQAegQAWgDQATgDAZAHQAVAGASASQASASgEAPQgDALgHAIIgBAAQAdALgJAjQgFARgJAHQgFAEgJACQAkAOgJAiQgHAdghACQguACgQAKQgTAPgSAJQgiATgZAAQgLAAgJgEgAnFDkQhzgUhFhNIgWgbQgJgMgJgOIgFgIQgKgTgKgUIgCgFQgVgrgRg3QgihwgbjGQgHg1gCg0IAAgZQAJhHAbhAQgPBhAPA6QCLjnCyhWQhhBPg/CUQB6h+BxhFQgaBKgyBKQgoAPggAeQBxgYCQAFIgMg5Ih4ATQBSg4A1hWQAdBYgQB0QBrg9BFhgQAJBkBJBSQgKhoAohCQAZBkArARQgUiXAShNQBIAcAvCPQAwiBhThvQBxBtBpgHQgbgkgUg9QCLAIBnBZQghh+gzhIQC1BVBKC+QARA9AJBCIABAGQAXCuAABvIAAAYQgDCLgsBWIgCAEIgFALIgCADIgDAFIgPAVQgtA7hOAlIgBABQhoAyhsAPIhrANIgaADQhIAIivAWQh7AQhUANIg9AJQgqAHgtAAQg6AAg/gLgAD3rcIAFA6QCLgsCDgGQhQgahKAAQg+AAg7ASg");

	// figure
	this.figure_mc = new lib.figure_mc();

	this.figure_mc.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.figure_mc).wait(1));

	// body
	this.body_mc = new lib.body_part_1_7_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-81.3,-100.1,162.8,200.3);
p.frameBounds = [rect];


(lib.part_1_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("EgEGAl2IgggEIhcgPQgngHgggTIgJgGQgZh3AxhwQAhhKA8gpQgVhugDgwIgDg+IAFhqIgBghIgGgzQgIgzgPhGQgeiNAAhxQAAhZAWhXQARgJAUgPQAiA/A3A8QARATAVATQAFBnBABgQBMBxB9AZIgBAQIgCAmQAAAhAEApQADAeAFAiQALBSAAAjQAAAvgKBUIgIBGQAZAXAYAjQBFBkAACHIgBAYQhPAjguALQgnAKg0AEQggADgjAAQhNAAgugGgEAHFAl1QgYgCgZgDQgjgFgjgHQg2gMgjgMQgegLgGgKQgOgXAAhMQAAggAGgfIABgEQgHhCgajGQgdjVAAgeIACgUIAHhBIAHg8QBYgMBFgyQAkgaAfglQAmguAXg0QAbhBADhKIAOgQQAhgkAaglQANACATAMIAHAEIANA2QATBeAABfQAAA2gEAsQgDAegGAaIgXByIgJAvIgCAJIgBAEQgBAHAMBAQANCHgfBnIgDAIQBFAQA0AtQBhBUAAChQAAAKgEAoIgBANQgiANgqAMQgyAOgsAIQg5AKguAAIgsgBgAJmRcQAvgFAgg4QAihWgTg8IgHgJQgGgfgJgXQgJgXACgbIAAgGQgBgYgLgSQgNgVgYALIAAgKQAAhthGhMIgEgEQgQgRgTgNQBtAoBZBNQBTBIAlBmQAtB+gpBWQgpBVgpAWQgpAVgoAFIgIAAQgjAAgXgdgApsPRQgkg4AAg6QAAg8Ahg2QA4hgDbh3IgKAJQhGBLAABuQgQAMgPAVQgLAPgLAUQggA5ACAsQgbBDATA4QAPArAPAQQhVgfguhHgABAIGQhig7huAAQgkAAggAGQATgJAJgGQAVgOAAgmIgEg7QBUgNB7gQQCvgWBHgIIAagDIAAAFQgCAaACAlQABAmARATQARAUBYAwQgpgLgwAAQhuAAhkA7QgUALgQAMQgQgMgUgLgAtchdQhHjUAAj2QAAkQB0jrQBojTCkhaQiCjKgVjFIgklOQgNh1gZg1Qgag0gWg1QgXg0BIgGQBIgHBFAYQBuAmBWBjQClC/BKDwQAaBWAOBZIAjDAQA7gUA7AKQgShYAAhXQAAkGAyh8QAIgRAIgPQAxhVBVAAQALAAA9AbQA9AcAZAAQATAAAmgKQAlgKANAAQAKAAAKADQBfBeAABtIgFBQQAABCASAhQARAhAAAWQAAAUgJAPQgQAWgkAAQgiAAgtgbQgKAngSAxQgVA7gXAwQA4AVBFAwIAeAWQBUBCBFBYQDtEuAIFnQAEDCgvCqQgnCMhKB6IAGgLIACgEQArhUADiLIABgYQAAhvgYiuIgBgGQgJhCgQg9QhLi+i0hVQiOhCjPgBQjIgCjTAyQiEAth/A4QiJA8hRB7QgcAqgTAuQgcBAgJBHIABAZQACA0AHA1QAaDGAjBuQAQA3AVAtIADAFQAJAUALATIAFAIQAIAOAKAMQibiAg/i5gApa/kQAGCxA3DKQAQA7BBBuQAoBEAiAtIAxgdQAqgZBLgGQgViXgzinQhAjRhIhsQhJhthQg7QglgbgZgJQAjBUAGCagAD711QA0htAaiEQAKgzAGg0QgkgogOgmQghhdgthJQgegxgcgaIgcBBQg2CBgJCNQgKCVAfCUQASgEATAAQA8AABBAjg");

	// figure
	this.figure_mc = new lib.figure_mc();

	this.figure_mc.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.figure_mc).wait(1));

	// body
	this.body_mc = new lib.body_part_1_6_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-93.2,-242.8,186.5,485.7);
p.frameBounds = [rect];


(lib.part_1_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("A17OPIhxh1ICcgwIBNiOIBcCGICfAdIhiCAIAWCgIiZg0IiTBGgAUlJJIiOAbIAoiLIhFh/ICSgFIBjhpIAxCIICDA+IhzBZIgSCPgAVygdQhFhEAAhhQAAhhBFhEQBFhFBgAAQBiAABEBFQAiAiARAqIgLgMQgxgyhHAAQhIAAgyAyQgyAzAABHQAABHAyAyQAyAyBIAAQAhAAAegLQg/AzhWAAQhgAAhFhDgA5EpfIirixIDvhJIB3jXICMDJID1ArIiXDEIAgDyIjrhOIjhBrg");

	// figure
	this.figure_mc = new lib.figure_mc();

	this.figure_mc.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.figure_mc).wait(1));

	// body
	this.body_mc = new lib.body_part_1_5_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-177.6,-107.3,355.3,214.8);
p.frameBounds = [rect];


(lib.part_1_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AeoSNIgMgLQhAg/gshQQgthQAghWQAHgUAPgNQBOhFBkAkQAPAGANAJQAVAPATARQAUgRAVgPQANgJAOgGQBlgkBOBFQAOANAHATIABABQAgBWgtBQQgxBXhIBDQg/A7hIAvQhHgvhAg7gEgiMAIjQhBg8gdgfQhehpAAhzQAAg2AogkQAngjA4AAQA3AAA/AuQAQALAOANQAOgNAPgLQBAguA2AAQA4AAAnAjQAoAkAAA2QAABzheBpQgcAfhBA8Qg+A5ghAjQghgjg+g5gANXvmQgpglgSgUQg6hBAAhIQAAgiAZgWQAYgWAjAAQAiAAAnAdIATAOIASgOQAogdAiAAQAjAAAYAWQAZAWAAAiQAABIg7BBQgRAUgpAlQgnAkgUAVQgVgVgmgkg");

	// figure
	this.figure_mc = new lib.figure_mc();

	this.figure_mc.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.figure_mc).wait(1));

	// body
	this.body_mc = new lib.body_part_1_4_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-237.7,-127.1,475.5,254.3);
p.frameBounds = [rect];


(lib.part_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("Af4THQgYgYAAgkQAAgiAYgZQAZgZAjABQAjgBAYAZQAZAZAAAiQAAAkgZAYQgYAZgjAAQgjAAgZgZgAf4QHQgYgZAAgjQAAgjAYgZQAZgYAjAAQAjAAAYAYQAZAZAAAjQAAAjgZAZQgYAYgjAAQgjAAgZgYgAf4NGQgYgZAAgiQAAgkAYgYQAZgYAjgBQAjABAYAYQAZAYAAAkQAAAigZAZQgYAYgjABQgjgBgZgYgAf4KGQgYgZAAgjQAAgjAYgYQAZgZAjAAQAjAAAYAZQAZAYAAAjQAAAjgZAZQgYAYgjAAQgjAAgZgYgEghuAIlQgZgYAAgkQAAgiAZgZQAYgYAjgBQAjABAZAYQAYAZAAAiQAAAkgYAYQgZAYgjABQgjgBgYgYgAf4HFQgYgZAAgiQAAgkAYgYQAZgZAjAAQAjAAAYAZQAZAYAAAkQAAAigZAZQgYAZgjgBQgjABgZgZgEghuAFnQgZgZAAgjQAAgjAZgYQAYgZAjAAQAjAAAZAZQAYAYAAAjQAAAjgYAZQgZAYgjAAQgjAAgYgYgAf4EFQgYgZAAgjQAAgjAYgYQAZgZAjAAQAjAAAYAZQAZAYAAAjQAAAjgZAZQgYAYgjAAQgjAAgZgYgAX6DdQgYgYAAgkQAAgjAYgYQAZgYAjAAQAjAAAYAYQAZAYAAAjQAAAkgZAYQgYAYgjAAQgjAAgZgYgEghuACoQgZgZAAgjQAAgiAZgZQAYgZAjABQAjgBAZAZQAYAZAAAiQAAAjgYAZQgZAYgjAAQgjAAgYgYgAf4BEQgYgYAAgkQAAghAYgYQAZgYAjAAQAjAAAYAYQAZAYAAAhQAAAkgZAYQgYAYgjAAQgjAAgZgYgAX6AdQgYgZAAggQAAgkAYgYQAZgZAjAAQAjAAAYAZQAZAYAAAkQAAAggZAZQgYAZgjAAQgjAAgZgZgEghugAUQgZgZAAgjQAAgjAZgZQAYgYAjAAQAjAAAZAYQAYAZAAAjQAAAjgYAZQgZAWgjAAQgjAAgYgWgAf4h7QgYgYAAgjQAAgjAYgZQAZgYAjAAQAjAAAYAYQAZAZAAAjQAAAjgZAYQgYAZgjAAQgjAAgZgZgAX6ihQgYgYAAgkQAAgiAYgZQAZgZAjAAQAjAAAYAZQAZAZAAAiQAAAkgZAYQgYAZgjAAQgjAAgZgZgEghugDTQgZgZAAgiQAAgkAZgYQAYgZAjAAQAjAAAZAZQAYAYAAAkQAAAigYAZQgZAZgjgBQgjABgYgZgAf4k7QgYgYAAgkQAAgiAYgZQAZgZAjABQAjgBAYAZQAZAZAAAiQAAAkgZAYQgYAZgjAAQgjAAgZgZgAX6lhQgYgYAAgkQAAgjAYgYQAZgYAjAAQAjAAAYAYQAZAYAAAjQAAAkgZAYQgYAYgjAAQgjAAgZgYgA17mFQgZgZAAgjQAAgjAZgZQAYgYAjAAQAjAAAZAYQAYAZAAAjQAAAjgYAZQgZAYgjAAQgjAAgYgYgEghugGSQgZgYAAgjQAAgjAZgZQAYgYAjAAQAjAAAZAYQAYAZAAAjQAAAjgYAYQgZAZgjAAQgjAAgYgZgAf4n8QgYgYAAgjQAAgjAYgZQAZgYAjAAQAjAAAYAYQAZAZAAAjQAAAjgZAYQgYAZgjAAQgjAAgZgZgAX6ohQgYgZAAgiQAAgkAYgYQAZgZAjAAQAjAAAYAZQAZAYAAAkQAAAigZAZQgYAZgjgBQgjABgZgZgA17pEQgZgZAAgiQAAgkAZgYQAYgZAjAAQAjAAAZAZQAYAYAAAkQAAAigYAZQgZAZgjgBQgjABgYgZgEghugJQQgZgYAAgkQAAgiAZgZQAYgYAjgBQAjABAZAYQAYAZAAAiQAAAkgYAYQgZAYgjABQgjgBgYgYgAf4q8QgYgYAAgkQAAgiAYgZQAZgYAjgBQAjABAYAYQAZAZAAAiQAAAkgZAYQgYAYgjABQgjgBgZgYgAX6rhQgYgYAAgkQAAgiAYgZQAZgZAjAAQAjAAAYAZQAZAZAAAiQAAAkgZAYQgYAZgjAAQgjAAgZgZgA17sDQgZgYAAgjQAAgjAZgZQAYgYAjAAQAjAAAZAYQAYAZAAAjQAAAjgYAYQgZAZgjAAQgjAAgYgZgEghugMOQgZgZAAgjQAAgjAZgYQAYgZAjAAQAjAAAZAZQAYAYAAAjQAAAjgYAZQgZAYgjAAQgjAAgYgYgANctDQgYgYAAgkQAAgiAYgZQAZgYAjgBQAjABAYAYQAZAZAAAiQAAAkgZAYQgYAYgjABQgjgBgZgYgAf4t8QgYgZAAgjQAAgjAYgZQAZgYAjAAQAjAAAYAYQAZAZAAAjQAAAjgZAZQgYAYgjAAQgjAAgZgYgAX6uhQgYgYAAgkQAAgjAYgYQAZgYAjAAQAjAAAYAYQAZAYAAAjQAAAkgZAYQgYAYgjAAQgjAAgZgYgA17vBQgZgYAAgkQAAgiAZgZQAYgYAjgBQAjABAZAYQAYAZAAAiQAAAkgYAYQgZAYgjABQgjgBgYgYgEghugPNQgZgZAAgjQAAgiAZgZQAYgZAjABQAjgBAZAZQAYAZAAAiQAAAjgYAZQgZAYgjAAQgjAAgYgYgANcwBQgYgZAAgjQAAgjAYgYQAZgZAjAAQAjAAAYAZQAZAYAAAjQAAAjgZAZQgYAYgjAAQgjAAgZgYgAf4w9QgYgZAAgiQAAgkAYgYQAZgZAjAAQAjAAAYAZQAZAYAAAkQAAAigZAZQgYAZgjgBQgjABgZgZgAX6xhQgYgZAAgiQAAgkAYgYIAIgHIBoAAIAHAHQAZAYAAAkQAAAigZAZQgYAZgjgBQgjABgZgZgA17x/QgZgZAAgjQAAgTAIgRICZAAQAHARAAATQAAAjgYAZQgZAYgjAAQgjAAgYgYgEghugSLQgZgZAAgjQAAgMADgMICiAAQADAMAAAMQAAAjgYAZQgZAYgjAAQgjAAgYgYgANczAQgNgNgGgSICeAAQgGASgOANQgYAYgjAAQgjAAgZgYg");

	// figure
	this.figure_mc = new lib.figure_mc();

	this.figure_mc.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.figure_mc).wait(1));

	// body
	this.body_mc = new lib.body_part_1_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-218.4,-124.8,436.9,249.6);
p.frameBounds = [rect];


(lib.part_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("EgnDAI8IAAiLQBniKC/BQQAKADAJAIQgCgZAAgdQAAhEAOg6QgOACgXgBQh3AAhThQQhQhLAAhhQgBh3A/hIIASgUQBAg7BTAAQBIgBA8AcQAhAPAUATQAIgVAOgTQA2hOBYglQArgRAvgIQA/gNA8AbQAiAQAeAVQAUgZAbgXQBmhaBzAAQBOAAAtAtIAGAHIAJgGQBDgpBDAAQBxAABcA8QBMAyAgBMQAngPAugBQBuAAA5BMIAJAKQAOgLAUgKQAtgYAtAAQAKAAAzAQIAEACIAGAzIACAgIgGBqIAEA/QACAtAVBuQg8ApggBKQgyBwAZB3IAJAHQAhASAmAHIBcAPIAhAFQAtAFBNAAQAkAAAfgCQAygEApgLQAugLBPgjIABgXQAAiHhEhlQgZgjgZgXIAIhGQAKhSAAguQAAgkgLhSQgFgigDgdQgDgqAAghIABgmIABgQQAjAHAoAAQAdAAAcgDIgHA7IgIBCIgBAUQgBAdAdDTQAbDGAGBCIgBAFQgFAeAAAgQgBBMAOAXQAHALAdAKQAjAMA2AMQAjAIAjAEQAZAEAYABIAsACQAuAAA6gLQArgIAygOQAqgLAigOIABgMQAFgogBgLQAAihhhhTQg0guhFgQIADgIQAghlgOiGQgMhAABgIIABgDIACgJIAJgwIAXhyQAGgaADgeQBOgvA+AAQBGAABNAsQArAYAdAeQBHgmBQABQB2AABUBKQAeAbASAcIAKgFQAtgZAgAAQBIAAA+AkQATAJAQANQAOhfBShSQBthvCaAAQClAABzBrQAxAuAiA6IAPAAQAzAAAwANIAAOXg");

	// figure
	this.figure_mc = new lib.figure_mc();

	this.figure_mc.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.figure_mc).wait(1));

	// body
	this.body_mc = new lib.body_part_1_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-250,-57.2,500,114.5);
p.frameBounds = [rect];


(lib.part_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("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AYgYQAZgYAAgkQAAgigZgZQgYgYgjgBQgjABgYAYgAX782QgYAYAAAjQAAAjAYAZQAZAYAjAAQAjAAAYgYQAZgZAAgjQAAgjgZgYQgYgZgjAAQgjAAgZAZgA169ZQgZAYAAAjQAAAjAZAYQAYAZAkAAQAiAAAZgZQAZgYgBgjQABgjgZgYQgZgZgiAAQgkAAgYAZgEghtgdmQgZAZAAAjQAAAjAZAZQAYAYAkAAQAiAAAZgYQAZgZgBgjQABgjgZgZQgZgYgiAAQgkAAgYAYgAf6/SQgZAZAAAjQAAAjAZAZQAYAYAjAAQAjAAAYgYQAZgZAAgjQAAgjgZgZQgYgYgjAAQgjAAgYAYgAX7/3QgYAZAAAjQAAAjAYAZQAZAYAjAAQAjAAAYgYQAZgZAAgjQAAgjgZgZQgYgYgjAAQgjAAgZAYgEgV6ggYQgZAZAAAiQAAAkAZAYQAYAZAkAAQAiAAAZgZQAZgYgBgkQABgigZgZQgZgZgiABQgkgBgYAZgEghtggkQgZAYAAAkQAAAiAZAZQAYAZAkgBQAiABAZgZQAZgZgBgiQABgkgZgYQgZgYgiAAQgkAAgYAYgEANeghZQgZAZAAAjQAAAjAZAZQAYAYAjAAQAjAAAYgYQAZgZAAgjQAAgjgZgZQgYgYgjAAQgjAAgYAYgEAf6giSQgZAYAAAkQAAAiAZAZQAYAZAjgBQAjABAYgZQAZgZAAgiQAAgkgZgYQgYgZgjAAQgjAAgYAZgEAX7gi3QgYAZAAAjQAAAjAYAYQAZAZAjAAQAjAAAYgZQAZgYAAgjQAAgjgZgZQgYgYgjAAQgjAAgZAYgEgV6gjXQgZAZAAAjQAAAjAZAZQAYAYAkAAQAiAAAZgYQAZgZgBgjQABgjgZgZQgZgYgiAAQgkAAgYAYgEghtgjjQgZAZAAAjQAAAjAZAYQAYAZAkAAQAiAAAZgZQAZgYgBgjQABgjgZgZQgZgYgiAAQgkAAgYAYgEANegkXQgZAYAAAkQAAAiAZAZQAYAZAjgBQAjABAYgZQAZgZAAgiQAAgkgZgYQgYgYgjAAQgjAAgYAYgEAf6glSQgZAYAAAjQAAAjAZAZQAYAYAjAAQAjAAAYgYQAZgZAAgjQAAgjgZgYQgYgZgjAAQgjAAgYAZg");

	// figure
	this.figure_mc = new lib.figure_mc();

	this.figure_mc.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.figure_mc).wait(1));

	// body
	this.body_mc = new lib.body_part_1_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-250,-243,500,486.1);
p.frameBounds = [rect];


(lib.heroes_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.hero_2_0_mc();
	this.instance.setTransform(570,280,1,1,10);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.hero_1_0_mc();
	this.instance_1.setTransform(230.1,280.5,1,1,-10,0,0,0,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// graph
	this.instance_2 = new lib.heroes_0_img();
	this.instance_2.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.decor_bottom_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.bg_photo_container_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-270,-270,540,540);
p.frameBounds = [rect];


(lib.decor_bottom_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.bg_photo_container_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-270,-270,540,540);
p.frameBounds = [rect];


(lib.decor_bottom_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.bg_photo_container_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-270,-270,540,540);
p.frameBounds = [rect];


(lib.decor_bottom_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.bg_photo_container_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-270,-270,540,540);
p.frameBounds = [rect];


(lib.check_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.check_0_mc();
	this.instance.setTransform(-50,0,1,1,0,0,180);

	this.instance_1 = new lib.check_0_mc();
	this.instance_1.setTransform(50,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-60,140,120);
p.frameBounds = [rect];


(lib.body_location_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_19 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(19).call(this.frame_19).wait(1));

	// animation
	this.instance = new lib.body_location_0_4_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.06,scaleY:1.06,alpha:0.531},9).to({scaleX:1,scaleY:1,alpha:0.012},10).wait(1));

	// animation
	this.instance_1 = new lib.body_location_1_4_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:1.06,scaleY:1.06},9).to({scaleX:1,scaleY:1},10).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-165,-145,330,290);
p.frameBounds = [rect, new cjs.Rectangle(-166.1,-145.9,332.2,292), new cjs.Rectangle(-167.2,-146.9,334.5,293.9), new cjs.Rectangle(-168.3,-147.9,336.7,295.9), new cjs.Rectangle(-169.4,-148.8,338.9,297.8), new cjs.Rectangle(-170.5,-149.8,341.1,299.8), new cjs.Rectangle(-171.6,-150.8,343.3,301.7), new cjs.Rectangle(-172.7,-151.8,345.5,303.6), new cjs.Rectangle(-173.8,-152.7,347.8,305.6), new cjs.Rectangle(-175,-153.7,350,307.5), new cjs.Rectangle(-173.9,-152.8,348,305.8), new cjs.Rectangle(-172.9,-151.9,346,304), new cjs.Rectangle(-171.9,-151.1,344,302.3), new cjs.Rectangle(-170.9,-150.2,342,300.5), new cjs.Rectangle(-169.9,-149.3,340,298.8), new cjs.Rectangle(-168.9,-148.4,338,297), new cjs.Rectangle(-167.9,-147.6,336,295.3), new cjs.Rectangle(-166.9,-146.7,334,293.5), new cjs.Rectangle(-165.9,-145.8,332,291.8), new cjs.Rectangle(-165,-145,330,290)];


(lib.body_location_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_19 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(19).call(this.frame_19).wait(1));

	// animation
	this.instance = new lib.body_location_0_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.06,scaleY:1.06,alpha:0.531},9).to({scaleX:1,scaleY:1,alpha:0.012},10).wait(1));

	// animation
	this.instance_1 = new lib.body_location_1_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:1.06,scaleY:1.06},9).to({scaleX:1,scaleY:1},10).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-165,-145,330,290);
p.frameBounds = [rect, new cjs.Rectangle(-166.1,-145.9,332.2,292), new cjs.Rectangle(-167.2,-146.9,334.5,293.9), new cjs.Rectangle(-168.3,-147.9,336.7,295.9), new cjs.Rectangle(-169.4,-148.8,338.9,297.8), new cjs.Rectangle(-170.5,-149.8,341.1,299.8), new cjs.Rectangle(-171.6,-150.8,343.3,301.7), new cjs.Rectangle(-172.7,-151.8,345.5,303.6), new cjs.Rectangle(-173.8,-152.7,347.8,305.6), new cjs.Rectangle(-175,-153.7,350,307.5), new cjs.Rectangle(-173.9,-152.8,348,305.8), new cjs.Rectangle(-172.9,-151.9,346,304), new cjs.Rectangle(-171.9,-151.1,344,302.3), new cjs.Rectangle(-170.9,-150.2,342,300.5), new cjs.Rectangle(-169.9,-149.3,340,298.8), new cjs.Rectangle(-168.9,-148.4,338,297), new cjs.Rectangle(-167.9,-147.6,336,295.3), new cjs.Rectangle(-166.9,-146.7,334,293.5), new cjs.Rectangle(-165.9,-145.8,332,291.8), new cjs.Rectangle(-165,-145,330,290)];


(lib.body_location_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_19 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(19).call(this.frame_19).wait(1));

	// animation
	this.instance = new lib.body_location_0_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.06,scaleY:1.06,alpha:0.531},9).to({scaleX:1,scaleY:1,alpha:0.012},10).wait(1));

	// animation
	this.instance_1 = new lib.body_location_1_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:1.06,scaleY:1.06},9).to({scaleX:1,scaleY:1},10).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-165,-145,330,290);
p.frameBounds = [rect, new cjs.Rectangle(-166.1,-145.9,332.2,292), new cjs.Rectangle(-167.2,-146.9,334.5,293.9), new cjs.Rectangle(-168.3,-147.9,336.7,295.9), new cjs.Rectangle(-169.4,-148.8,338.9,297.8), new cjs.Rectangle(-170.5,-149.8,341.1,299.8), new cjs.Rectangle(-171.6,-150.8,343.3,301.7), new cjs.Rectangle(-172.7,-151.8,345.5,303.6), new cjs.Rectangle(-173.8,-152.7,347.8,305.6), new cjs.Rectangle(-175,-153.7,350,307.5), new cjs.Rectangle(-173.9,-152.8,348,305.8), new cjs.Rectangle(-172.9,-151.9,346,304), new cjs.Rectangle(-171.9,-151.1,344,302.3), new cjs.Rectangle(-170.9,-150.2,342,300.5), new cjs.Rectangle(-169.9,-149.3,340,298.8), new cjs.Rectangle(-168.9,-148.4,338,297), new cjs.Rectangle(-167.9,-147.6,336,295.3), new cjs.Rectangle(-166.9,-146.7,334,293.5), new cjs.Rectangle(-165.9,-145.8,332,291.8), new cjs.Rectangle(-165,-145,330,290)];


(lib.body_location_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_19 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(19).call(this.frame_19).wait(1));

	// animation
	this.instance = new lib.body_location_0_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.06,scaleY:1.06,alpha:0.531},9).to({scaleX:1,scaleY:1,alpha:0.012},10).wait(1));

	// animation
	this.instance_1 = new lib.body_location_1_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:1.06,scaleY:1.06},9).to({scaleX:1,scaleY:1},10).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-165,-145,330,290);
p.frameBounds = [rect, new cjs.Rectangle(-166.1,-145.9,332.2,292), new cjs.Rectangle(-167.2,-146.9,334.5,293.9), new cjs.Rectangle(-168.3,-147.9,336.7,295.9), new cjs.Rectangle(-169.4,-148.8,338.9,297.8), new cjs.Rectangle(-170.5,-149.8,341.1,299.8), new cjs.Rectangle(-171.6,-150.8,343.3,301.7), new cjs.Rectangle(-172.7,-151.8,345.5,303.6), new cjs.Rectangle(-173.8,-152.7,347.8,305.6), new cjs.Rectangle(-175,-153.7,350,307.5), new cjs.Rectangle(-173.9,-152.8,348,305.8), new cjs.Rectangle(-172.9,-151.9,346,304), new cjs.Rectangle(-171.9,-151.1,344,302.3), new cjs.Rectangle(-170.9,-150.2,342,300.5), new cjs.Rectangle(-169.9,-149.3,340,298.8), new cjs.Rectangle(-168.9,-148.4,338,297), new cjs.Rectangle(-167.9,-147.6,336,295.3), new cjs.Rectangle(-166.9,-146.7,334,293.5), new cjs.Rectangle(-165.9,-145.8,332,291.8), new cjs.Rectangle(-165,-145,330,290)];


(lib.animation_title_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// title
	this.instance = new lib.title_mc();
	this.instance.setTransform(-0.5,-0.5,1,1,0,0,0,-0.5,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.bg_title_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-190,-170,380,340);
p.frameBounds = [rect];


(lib.animation_title_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.animation_title_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({y:10},39).to({y:0},40).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-190,-170,380,340);
p.frameBounds = [rect, new cjs.Rectangle(-190,-169.7,380,340), new cjs.Rectangle(-190,-169.5,380,340), new cjs.Rectangle(-190,-169.2,380,340), new cjs.Rectangle(-190,-168.9,380,340), new cjs.Rectangle(-190,-168.7,380,340), new cjs.Rectangle(-190,-168.4,380,340), new cjs.Rectangle(-190,-168.2,380,340), new cjs.Rectangle(-190,-167.9,380,340), new cjs.Rectangle(-190,-167.7,380,340), new cjs.Rectangle(-190,-167.4,380,340), new cjs.Rectangle(-190,-167.2,380,340), new cjs.Rectangle(-190,-166.9,380,340), new cjs.Rectangle(-190,-166.6,380,340), new cjs.Rectangle(-190,-166.4,380,340), new cjs.Rectangle(-190,-166.1,380,340), new cjs.Rectangle(-190,-165.9,380,340), new cjs.Rectangle(-190,-165.6,380,340), new cjs.Rectangle(-190,-165.4,380,340), new cjs.Rectangle(-190,-165.1,380,340), new cjs.Rectangle(-190,-164.8,380,340), new cjs.Rectangle(-190,-164.6,380,340), new cjs.Rectangle(-190,-164.3,380,340), new cjs.Rectangle(-190,-164.1,380,340), new cjs.Rectangle(-190,-163.8,380,340), new cjs.Rectangle(-190,-163.6,380,340), new cjs.Rectangle(-190,-163.3,380,340), new cjs.Rectangle(-190,-163.1,380,340), new cjs.Rectangle(-190,-162.8,380,340), new cjs.Rectangle(-190,-162.5,380,340), new cjs.Rectangle(-190,-162.3,380,340), new cjs.Rectangle(-190,-162,380,340), new cjs.Rectangle(-190,-161.8,380,340), new cjs.Rectangle(-190,-161.5,380,340), new cjs.Rectangle(-190,-161.3,380,340), new cjs.Rectangle(-190,-161,380,340), new cjs.Rectangle(-190,-160.7,380,340), new cjs.Rectangle(-190,-160.5,380,340), new cjs.Rectangle(-190,-160.2,380,340), new cjs.Rectangle(-190,-160,380,340), new cjs.Rectangle(-190,-160.2,380,340), new cjs.Rectangle(-190,-160.5,380,340), new cjs.Rectangle(-190,-160.7,380,340), new cjs.Rectangle(-190,-161,380,340), new cjs.Rectangle(-190,-161.2,380,340), new cjs.Rectangle(-190,-161.5,380,340), new cjs.Rectangle(-190,-161.7,380,340), new cjs.Rectangle(-190,-162,380,340), new cjs.Rectangle(-190,-162.2,380,340), new cjs.Rectangle(-190,-162.5,380,340), new cjs.Rectangle(-190,-162.7,380,340), new cjs.Rectangle(-190,-163,380,340), new cjs.Rectangle(-190,-163.2,380,340), new cjs.Rectangle(-190,-163.5,380,340), new cjs.Rectangle(-190,-163.7,380,340), new cjs.Rectangle(-190,-164,380,340), new cjs.Rectangle(-190,-164.2,380,340), new cjs.Rectangle(-190,-164.5,380,340), new cjs.Rectangle(-190,-164.7,380,340), new cjs.Rectangle(-190,-165,380,340), new cjs.Rectangle(-190,-165.2,380,340), new cjs.Rectangle(-190,-165.5,380,340), new cjs.Rectangle(-190,-165.7,380,340), new cjs.Rectangle(-190,-166,380,340), new cjs.Rectangle(-190,-166.2,380,340), new cjs.Rectangle(-190,-166.5,380,340), new cjs.Rectangle(-190,-166.7,380,340), new cjs.Rectangle(-190,-167,380,340), new cjs.Rectangle(-190,-167.2,380,340), new cjs.Rectangle(-190,-167.5,380,340), new cjs.Rectangle(-190,-167.7,380,340), new cjs.Rectangle(-190,-168,380,340), new cjs.Rectangle(-190,-168.2,380,340), new cjs.Rectangle(-190,-168.5,380,340), new cjs.Rectangle(-190,-168.7,380,340), new cjs.Rectangle(-190,-169,380,340), new cjs.Rectangle(-190,-169.2,380,340), new cjs.Rectangle(-190,-169.5,380,340), new cjs.Rectangle(-190,-169.7,380,340), new cjs.Rectangle(-190,-170,380,340)];


(lib.animation_pipet_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.object_mc = new lib.pipet_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.object_mc).wait(149).to({scaleX:0.98,scaleY:0.94,skewX:-32.3,skewY:-27.8,y:5},10).to({scaleX:1,scaleY:1,rotation:-30,skewX:0,skewY:0,y:-5},10).to({rotation:0,y:0},10).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-40,80,80);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-41.9,-41.1,84,83.2), new cjs.Rectangle(-43.9,-42,87.9,86.2), new cjs.Rectangle(-45.8,-42.9,91.7,88.8), new cjs.Rectangle(-47.5,-43.6,95.1,91.2), new cjs.Rectangle(-49.1,-44.1,98.3,93.3), new cjs.Rectangle(-50.5,-44.5,101.1,95.1), new cjs.Rectangle(-51.8,-44.7,103.6,96.6), new cjs.Rectangle(-52.8,-45,105.7,98.1), new cjs.Rectangle(-53.8,-45,107.7,99.1), new cjs.Rectangle(-54.6,-45,109.3,100), new cjs.Rectangle(-54.5,-46.3,109.2,100.8), new cjs.Rectangle(-54.5,-47.8,109.2,101.7), new cjs.Rectangle(-54.6,-49.2,109.3,102.5), new cjs.Rectangle(-54.6,-50.6,109.2,103.4), new cjs.Rectangle(-54.5,-52.1,109.2,104.4), new cjs.Rectangle(-54.5,-53.6,109.2,105.4), new cjs.Rectangle(-54.5,-55.1,109.1,106.4), new cjs.Rectangle(-54.5,-56.5,109.1,107.3), new cjs.Rectangle(-54.4,-58,109,108.3), new cjs.Rectangle(-54.6,-59.6,109.3,109.3), new cjs.Rectangle(-53.6,-58.2,107.4,107.4), new cjs.Rectangle(-52.7,-56.8,105.7,105.7), new cjs.Rectangle(-51.5,-55,103.1,103.1), new cjs.Rectangle(-50.3,-53.3,100.7,100.7), new cjs.Rectangle(-48.8,-51.4,97.7,97.7), new cjs.Rectangle(-47.2,-49.2,94.6,94.6), new cjs.Rectangle(-45.6,-47.2,91.4,91.5), new cjs.Rectangle(-43.8,-44.8,87.7,87.7), new cjs.Rectangle(-42,-42.5,84.1,84.1), new cjs.Rectangle(-40,-40,80,80)];


(lib.animation_eraser_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.eraser_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(170).to({x:-5},9).to({x:5},20).to({x:0},10).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-40,80,80);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-40.5,-40,80,80), new cjs.Rectangle(-41.1,-40,80,80), new cjs.Rectangle(-41.6,-40,80,80), new cjs.Rectangle(-42.2,-40,80,80), new cjs.Rectangle(-42.8,-40,80,80), new cjs.Rectangle(-43.3,-40,80,80), new cjs.Rectangle(-43.9,-40,80,80), new cjs.Rectangle(-44.4,-40,80,80), new cjs.Rectangle(-45,-40,80,80), new cjs.Rectangle(-44.5,-40,80,80), new cjs.Rectangle(-44,-40,80,80), new cjs.Rectangle(-43.5,-40,80,80), new cjs.Rectangle(-43,-40,80,80), new cjs.Rectangle(-42.5,-40,80,80), new cjs.Rectangle(-42,-40,80,80), new cjs.Rectangle(-41.5,-40,80,80), new cjs.Rectangle(-41,-40,80,80), new cjs.Rectangle(-40.5,-40,80,80), new cjs.Rectangle(-40,-40,80,80), new cjs.Rectangle(-39.5,-40,80,80), new cjs.Rectangle(-39,-40,80,80), new cjs.Rectangle(-38.5,-40,80,80), new cjs.Rectangle(-38,-40,80,80), new cjs.Rectangle(-37.5,-40,80,80), new cjs.Rectangle(-37,-40,80,80), new cjs.Rectangle(-36.5,-40,80,80), new cjs.Rectangle(-36,-40,80,80), new cjs.Rectangle(-35.5,-40,80,80), new cjs.Rectangle(-35,-40,80,80), new cjs.Rectangle(-35.5,-40,80,80), new cjs.Rectangle(-36,-40,80,80), new cjs.Rectangle(-36.5,-40,80,80), new cjs.Rectangle(-37,-40,80,80), new cjs.Rectangle(-37.5,-40,80,80), new cjs.Rectangle(-38,-40,80,80), new cjs.Rectangle(-38.5,-40,80,80), new cjs.Rectangle(-39,-40,80,80), new cjs.Rectangle(-39.5,-40,80,80), new cjs.Rectangle(-40,-40,80,80)];


(lib.curtain_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// decor
	this.instance = new lib.cupids_arrow_mc();
	this.instance.setTransform(875,505,1,1,135);

	this.instance_1 = new lib.cupids_arrow_mc();
	this.instance_1.setTransform(898,117,1,1,45);

	this.instance_2 = new lib.cupids_arrow_mc();
	this.instance_2.setTransform(904,309,1,1,-135);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// graph
	this.instance_3 = new lib.curtain_2_img();

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,1200,600);
p.frameBounds = [rect];


(lib.curtain_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// decor
	this.instance = new lib.cupids_arrow_mc();
	this.instance.setTransform(357,114,1,1,-90);

	this.instance_1 = new lib.cupids_arrow_mc();
	this.instance_1.setTransform(232,405,1,1,-135);

	this.instance_2 = new lib.cupids_arrow_mc();
	this.instance_2.setTransform(325,509,1,1,45);

	this.instance_3 = new lib.cupids_arrow_mc();
	this.instance_3.setTransform(202,207,1,1,135);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// graph
	this.instance_4 = new lib.curtain_1_img();

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,1200,600);
p.frameBounds = [rect];


(lib.curtain_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{mid:22,end:59});

	// timeline functions:
	this.frame_59 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(59).call(this.frame_59).wait(1));

	// logo
	this.instance = new lib.curtain_4_mc();
	this.instance.setTransform(600.1,300.1,0.5,0.5,0,0,0,0.1,0.1);
	this.instance.alpha = 0.012;
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(9).to({_off:false},0).to({regX:0,regY:0,scaleX:1,scaleY:1,x:600,y:300,alpha:1},10).wait(9).to({scaleX:0.5,scaleY:0.5,alpha:0.012},11).to({_off:true},1).wait(20));

	// curtain_1
	this.instance_1 = new lib.curtain_1_mc();
	this.instance_1.setTransform(-1000,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1).to({x:0},18).wait(9).to({x:-1000},30).wait(2));

	// curtain_2
	this.instance_2 = new lib.curtain_2_mc();
	this.instance_2.setTransform(1000,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1).to({x:0},18).wait(9).to({x:1000},30).wait(2));

	// bg
	this.instance_3 = new lib.curtain_3_mc();
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(19).to({_off:false},0).wait(9).to({_off:true},1).wait(31));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-1000,0,3200,600);
p.frameBounds = [rect, rect, new cjs.Rectangle(-944.4,0,3088.9,600), new cjs.Rectangle(-888.9,0,2977.8,600), new cjs.Rectangle(-833.3,0,2866.7,600), new cjs.Rectangle(-777.7,0,2755.5,600), new cjs.Rectangle(-722.2,0,2644.4,600), new cjs.Rectangle(-666.6,0,2533.3,600), new cjs.Rectangle(-611.1,0,2422.2,600), new cjs.Rectangle(-555.5,0,2311.1,600), new cjs.Rectangle(-500,0,2200,600), new cjs.Rectangle(-444.4,0,2088.9,600), new cjs.Rectangle(-388.9,0,1977.8,600), new cjs.Rectangle(-333.3,0,1866.7,600), new cjs.Rectangle(-277.7,0,1755.5,600), new cjs.Rectangle(-222.2,0,1644.5,600), new cjs.Rectangle(-166.6,0,1533.3,600), new cjs.Rectangle(-111.1,0,1422.2,600), new cjs.Rectangle(-55.5,0,1311.1,600), rect=new cjs.Rectangle(0,0,1200,600), rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-33.3,0,1266.7,600), new cjs.Rectangle(-66.6,0,1333.3,600), new cjs.Rectangle(-100,0,1400,600), new cjs.Rectangle(-133.3,0,1466.7,600), new cjs.Rectangle(-166.6,0,1533.3,600), new cjs.Rectangle(-200,0,1600,600), new cjs.Rectangle(-233.3,0,1666.7,600), new cjs.Rectangle(-266.6,0,1733.3,600), new cjs.Rectangle(-300,0,1800,600), new cjs.Rectangle(-333.3,0,1866.7,600), new cjs.Rectangle(-366.6,0,1933.3,600), new cjs.Rectangle(-400,0,2000,600), new cjs.Rectangle(-433.3,0,2066.7,600), new cjs.Rectangle(-466.6,0,2133.3,600), new cjs.Rectangle(-500,0,2200,600), new cjs.Rectangle(-533.3,0,2266.7,600), new cjs.Rectangle(-566.6,0,2333.3,600), new cjs.Rectangle(-600,0,2400,600), new cjs.Rectangle(-633.3,0,2466.7,600), new cjs.Rectangle(-666.6,0,2533.3,600), new cjs.Rectangle(-700,0,2600,600), new cjs.Rectangle(-733.3,0,2666.7,600), new cjs.Rectangle(-766.6,0,2733.3,600), new cjs.Rectangle(-800,0,2800,600), new cjs.Rectangle(-833.3,0,2866.7,600), new cjs.Rectangle(-866.6,0,2933.3,600), new cjs.Rectangle(-900,0,3000,600), new cjs.Rectangle(-933.3,0,3066.7,600), new cjs.Rectangle(-966.6,0,3133.3,600), rect=new cjs.Rectangle(-1000,0,3200,600), rect];


(lib.copyright_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// animation
	this.instance = new lib.copyright_3_mc();
	this.instance.setTransform(200,200,0.6,0.6);
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1,scaleY:1,x:0,y:0,alpha:1},9,cjs.Ease.get(-1)).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(50,110,300,180);
p.frameBounds = [rect, new cjs.Rectangle(46.3,106.8,302.5,181.5), new cjs.Rectangle(35.2,97.1,309.9,186), new cjs.Rectangle(16.7,81.1,322.2,193.4), new cjs.Rectangle(-9.3,58.6,339.5,203.7), new cjs.Rectangle(-42.6,29.7,361.7,217.1), new cjs.Rectangle(-83.3,-5.5,388.9,233.4), new cjs.Rectangle(-131.4,-47.2,421,252.6), new cjs.Rectangle(-187,-95.4,458,274.8), new cjs.Rectangle(-250,-150,500,300)];


(lib.sound_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.sound_4_mc();
	this.instance.setTransform(7,0,0.4,0.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.sound_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.sound_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.sound_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({rotation:-10},5).to({rotation:10},10).to({rotation:0},5).wait(51));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-62,-62,124.1,124.1), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-69.5,-69.5,139,139), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-62,-62,124.1,124.1), new cjs.Rectangle(-59.9,-59.9,120,120), new cjs.Rectangle(-62,-62,124.1,124.1), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-69.5,-69.5,139,139), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-62,-62,124.1,124.1), rect=new cjs.Rectangle(-60,-60,120,120), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.sound_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.sound_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({rotation:-10},5).to({rotation:10},10).to({rotation:0},5).wait(51));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-62,-62,124.1,124.1), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-69.5,-69.5,139,139), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-62,-62,124.1,124.1), new cjs.Rectangle(-59.9,-59.9,120,120), new cjs.Rectangle(-62,-62,124.1,124.1), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-69.5,-69.5,139,139), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-62,-62,124.1,124.1), rect=new cjs.Rectangle(-60,-60,120,120), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.remove_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.remove_1_mc();
	this.instance.setTransform(0,0,1.167,1.167);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:1.33,scaleY:1.33},0).wait(1).to({scaleX:1.17,scaleY:1.17},0).wait(1).to({scaleX:1.33,scaleY:1.33},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35,-35,70,70);
p.frameBounds = [rect, new cjs.Rectangle(-40,-40,80,80), new cjs.Rectangle(-35,-35,70,70), new cjs.Rectangle(-40,-40,80,80)];


(lib.play_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.play_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(59).to({x:5},5).to({x:-5},10).to({x:0},5).wait(1));

	// bg
	this.instance_1 = new lib.bg_large_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(59).to({scaleX:1.05,scaleY:1.05},5).to({scaleX:1,scaleY:1},10).wait(6));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-96,-96,192,192), new cjs.Rectangle(-96.9,-96.9,194,194), new cjs.Rectangle(-97.9,-97.9,196,196), new cjs.Rectangle(-98.9,-98.9,198,198), new cjs.Rectangle(-100,-100,200,200), new cjs.Rectangle(-99.4,-99.4,199,199), new cjs.Rectangle(-98.9,-98.9,198,198), new cjs.Rectangle(-98.4,-98.4,197,197), new cjs.Rectangle(-97.9,-97.9,196,196), new cjs.Rectangle(-97.4,-97.4,195,195), new cjs.Rectangle(-96.9,-96.9,194,194), new cjs.Rectangle(-97,-96.4,193.6,193), new cjs.Rectangle(-98,-95.9,194.1,192), new cjs.Rectangle(-99,-95.4,194.6,191), new cjs.Rectangle(-100,-95,195,190), new cjs.Rectangle(-99,-95,194,190), new cjs.Rectangle(-98,-95,193,190), new cjs.Rectangle(-97,-95,192,190), new cjs.Rectangle(-96,-95,191,190), new cjs.Rectangle(-95,-95,190,190)];


(lib.photo_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.photo_3_mc();
	this.instance.setTransform(-25,25,1,1,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(59).to({scaleX:1.2,scaleY:1.2,x:-35,y:35},20).to({scaleX:1,scaleY:1,x:-25,y:25},10).wait(1));

	// animation
	this.instance_1 = new lib.photo_3_mc();
	this.instance_1.setTransform(-25,-25,1,1,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(59).to({scaleX:1.2,scaleY:1.2,x:-35,y:-35},20).to({scaleX:1,scaleY:1,x:-25,y:-25},10).wait(1));

	// animation
	this.instance_2 = new lib.photo_3_mc();
	this.instance_2.setTransform(25,25,1,1,90);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(59).to({regX:2.5,regY:-2.5,scaleX:1.2,scaleY:1.2,x:38,y:38},20).to({regX:0,regY:0,scaleX:1,scaleY:1,x:25,y:25},10).wait(1));

	// animation
	this.instance_3 = new lib.photo_3_mc();
	this.instance_3.setTransform(25,-25);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(59).to({scaleX:1.2,scaleY:1.2,x:35,y:-35},20).to({scaleX:1,scaleY:1,x:25,y:-25},10).wait(1));

	// graph
	this.instance_4 = new lib.photo_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(59).to({scaleX:1.33,scaleY:1.33},10).to({scaleX:1,scaleY:1},20).wait(1));

	// graph
	this.instance_5 = new lib.photo_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(90));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.photo_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.photo_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(4));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, rect, rect, rect];


(lib.more_games_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.more_games_7_mc();
	this.instance.setTransform(97.9,45,2.363,2.363,0,0,0,3.5,3.9);

	this.instance_1 = new lib.more_games_7_mc();
	this.instance_1.setTransform(127.2,56.6,1.553,1.553,0,0,0,3.5,3.9);

	this.instance_2 = new lib.more_games_7_mc();
	this.instance_2.setTransform(117.9,50.5,2.363,2.363,0,0,0,3.5,3.9);

	this.instance_3 = new lib.more_games_7_mc();
	this.instance_3.setTransform(26.9,80,2.363,2.363,0,0,0,3.5,3.9);

	this.instance_4 = new lib.more_games_7_mc();
	this.instance_4.setTransform(56.4,108.1,2.363,2.363,0,0,0,3.5,3.9);

	this.instance_5 = new lib.more_games_7_mc();
	this.instance_5.setTransform(71.4,113.1,2.363,2.363,0,0,0,3.5,3.9);

	this.instance_6 = new lib.more_games_11_mc();
	this.instance_6.setTransform(94.6,90.6,0.964,0.964,-15,0,0,22.1,10);

	this.instance_7 = new lib.more_games_13_mc();
	this.instance_7.setTransform(16,64.1,0.987,0.987,60,0,0,11.8,12);

	this.instance_8 = new lib.more_games_13_mc();
	this.instance_8.setTransform(64,100.6,1.051,1.051,0,0,0,11.9,11.9);

	this.instance_9 = new lib.more_games_12_img();
	this.instance_9.setTransform(10.7,37.7);

	this.instance_10 = new lib.more_games_14_mc();
	this.instance_10.setTransform(82,109.1,0.929,0.929,180,0,0,8.3,13.3);

	this.instance_11 = new lib.more_games_9_mc();
	this.instance_11.setTransform(79.8,80.3,1,1,0,0,0,41.1,30);

	this.instance_12 = new lib.more_games_15_mc();
	this.instance_12.setTransform(81.5,45.2,2.743,2.743,0,0,0,3.8,3.8);

	this.instance_13 = new lib.more_games_14_mc();
	this.instance_13.setTransform(53.4,48.6,1.196,1.196,150,0,0,8.3,13.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 3
	this.instance_14 = new lib.more_games_11_img();
	this.instance_14.setTransform(95,33.3,0.897,0.897,-30);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(1));

	// Слой 2
	this.instance_15 = new lib.more_games_4_img();
	this.instance_15.setTransform(26.4,5.4,0.339,0.339,-15);

	this.instance_16 = new lib.more_games_5_img();
	this.instance_16.setTransform(98.4,5.1,0.239,0.239,30);

	this.instance_17 = new lib.more_games_2_img();
	this.instance_17.setTransform(107,0,0.529,0.529,15);

	this.instance_18 = new lib.more_games_3_img();
	this.instance_18.setTransform(44.2,4.7,0.316,0.316);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,150.7,122.4);
p.frameBounds = [rect];


(lib.more_games_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.more_games_12_mc();
	this.instance.setTransform(-4.8,-46.8,0.322,0.322,0,0,0,25,25);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(41).to({_off:false},0).to({regX:24.9,regY:24.9,scaleX:0.91,scaleY:0.91,y:-46.9},3).to({regX:25,regY:25,scaleX:0.32,scaleY:0.32,y:-46.8},4).to({_off:true},1).wait(17).to({_off:false},0).to({regX:24.9,regY:24.9,scaleX:0.91,scaleY:0.91,y:-46.9},3).to({regX:25,regY:25,scaleX:0.32,scaleY:0.32,y:-46.8},4).to({_off:true},1).wait(32));

	// animation
	this.instance_1 = new lib.more_games_12_mc();
	this.instance_1.setTransform(-4.8,25.2,0.322,0.322,0,0,0,25,25);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(36).to({_off:false},0).to({regX:24.9,regY:24.9,scaleX:0.91,scaleY:0.91,y:25.1},3).to({regX:25,regY:25,scaleX:0.32,scaleY:0.32,y:25.2},4).to({_off:true},1).wait(17).to({_off:false},0).to({regX:24.9,regY:24.9,scaleX:0.91,scaleY:0.91,y:25.1},3).to({regX:25,regY:25,scaleX:0.32,scaleY:0.32,y:25.2},4).to({_off:true},1).wait(37));

	// animation
	this.instance_2 = new lib.more_games_12_mc();
	this.instance_2.setTransform(-45.1,-28.6,0.418,0.418,0,0,0,25,25);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(32).to({_off:false},0).to({regX:24.9,scaleX:1.18,scaleY:1.18},3).to({regX:25,scaleX:0.42,scaleY:0.42},4).to({_off:true},1).wait(17).to({_off:false},0).to({regX:24.9,scaleX:1.18,scaleY:1.18},3).to({regX:25,scaleX:0.42,scaleY:0.42},4).to({_off:true},1).wait(41));

	// animation
	this.instance_3 = new lib.more_games_12_mc();
	this.instance_3.setTransform(17.9,11.3,0.418,0.418,0,0,0,25,25);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(25).to({_off:false},0).to({regX:24.9,scaleX:1.18,scaleY:1.18},3).to({regX:25,scaleX:0.42,scaleY:0.42},4).to({_off:true},1).wait(17).to({_off:false},0).to({regX:24.9,scaleX:1.18,scaleY:1.18},3).to({regX:25,scaleX:0.42,scaleY:0.42},4).to({_off:true},1).wait(48));

	// animation
	this.instance_4 = new lib.more_games_8_mc();
	this.instance_4.setTransform(38.3,-2.7,1,1,-105,0,0,24.9,33.9);
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(19).to({_off:false},0).to({rotation:0,x:62.7,y:23.2},11,cjs.Ease.get(1)).wait(54).to({scaleX:0.69,scaleY:0.69,rotation:-105,x:34.8,y:7.2},12,cjs.Ease.get(-1)).to({_off:true},2).wait(8));

	// animation
	this.instance_5 = new lib.more_games_5_mc();
	this.instance_5.setTransform(0.2,-6.5,1.074,0.924,0,0,0,67.1,57.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(9).to({regX:67.2,scaleX:0.96,scaleY:0.83,y:-5},4,cjs.Ease.get(-1)).to({scaleX:1,scaleY:0.57,y:-25.8},2).to({regX:67.1,scaleX:1.07,scaleY:0.07,y:-58.5},4).to({_off:true},1).wait(72).to({_off:false},0).to({scaleY:0.92,y:-6.5},7).to({y:-4.5},2).to({y:-6.5},2).wait(3));

	// animation
	this.instance_6 = new lib.more_games_3_mc();
	this.instance_6.setTransform(0.3,21.9,1.074,1.074,0,0,0,67.2,47.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(9).to({scaleX:0.96,scaleY:0.96,x:0.2,y:20.3},4,cjs.Ease.get(-1)).to({scaleX:1.07,scaleY:1.07,x:0.3,y:21.9},4,cjs.Ease.get(1)).wait(82).to({y:23.9},2).to({y:21.9},2).wait(3));

	// animation
	this.instance_7 = new lib.more_games_4_mc();
	this.instance_7.setTransform(3,2.2,0.815,0.685,0,0,0,75.3,61.2);
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(13).to({_off:false},0).to({scaleX:1,scaleY:0.84,x:3.5,y:-3.3},6).to({scaleY:1.09,y:-18.8},6,cjs.Ease.get(1)).to({scaleY:1,y:-13.3},2).wait(58).to({scaleY:0.88,y:-5.7},6).to({regX:75.4,scaleX:0.91,scaleY:0.79,y:1.4},7).to({_off:true},1).wait(7));

	// animation
	this.instance_8 = new lib.more_games_2_mc();
	this.instance_8.setTransform(0.3,6.9,1.074,1.074,0,0,0,67.2,61.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(9).to({scaleX:0.96,scaleY:0.96,x:0.2},4,cjs.Ease.get(-1)).to({scaleX:1.07,scaleY:1.07,x:0.3},4,cjs.Ease.get(1)).wait(82).to({y:8.9},2).to({y:6.9},2).wait(3));

	// animation
	this.instance_9 = new lib.more_games_6_mc();
	this.instance_9.setTransform(0.2,-61.5,1.074,0.039,0,180,0,67.1,57.5);
	this.instance_9._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(20).to({_off:false},0).to({regY:57.1,scaleY:0.29,y:-72.8},5).wait(60).to({regY:57.5,scaleY:0.04,y:-61.5},6,cjs.Ease.get(-1)).to({_off:true},1).wait(14));

	// graph
	this.instance_10 = new lib.more_games_10_mc();
	this.instance_10.setTransform(2.2,16.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(106));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-72.3,-59.4,145,139.6);
p.frameBounds = [rect, rect=new cjs.Rectangle(-72.2,-59.3,144.9,139.5), rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-72.3,-59.4,145,139.6), new cjs.Rectangle(-71.8,-58.9,144,139.1), new cjs.Rectangle(-70.3,-57.6,142.4,137.8), new cjs.Rectangle(-68,-55.4,140.1,135.6), new cjs.Rectangle(-67.6,-52.3,139.7,132.6), new cjs.Rectangle(-68,-55.5,140.1,135.7), new cjs.Rectangle(-70.4,-58.6,142.5,138.9), new cjs.Rectangle(-71.8,-59.5,144,139.7), new cjs.Rectangle(-72.3,-60.3,146.5,140.6), new cjs.Rectangle(-72.2,-61.3,148.7,141.6), new cjs.Rectangle(-72.2,-62.2,151.1,142.5), new cjs.Rectangle(-72.2,-64.6,151.1,144.8), new cjs.Rectangle(-72.2,-71.8,158.9,152), new cjs.Rectangle(-72.2,-77.7,164.1,158), new cjs.Rectangle(-72.2,-83.3,166.4,163.6), new cjs.Rectangle(-72.2,-89.6,166.5,169.9), new cjs.Rectangle(-72.2,-96,165.6,176.2), new cjs.Rectangle(-72.2,-95.9,164.1,176.2), new cjs.Rectangle(-72.2,-95.9,162.5,176.2), new cjs.Rectangle(-72.2,-95.9,161.1,176.2), new cjs.Rectangle(-72.2,-95.9,160.2,176.2), rect=new cjs.Rectangle(-72.2,-95.9,160,176.2), rect, rect, rect, rect, new cjs.Rectangle(-74.5,-95.9,162.3,176.2), rect=new cjs.Rectangle(-72.2,-95.9,160,176.2), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-74.5,-95.9,162.3,176.2), rect=new cjs.Rectangle(-72.2,-95.9,160,176.2), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-72.3,-96,160.1,176.2), new cjs.Rectangle(-72.2,-95.1,160.6,175.4), new cjs.Rectangle(-72.2,-92.5,161.4,172.7), new cjs.Rectangle(-72.2,-88.1,162.1,168.3), new cjs.Rectangle(-72.2,-82,162.5,162.3), new cjs.Rectangle(-72.2,-74.2,162.4,154.4), new cjs.Rectangle(-72.2,-64.6,161.3,144.8), new cjs.Rectangle(-72.2,-62.2,158.6,142.5), new cjs.Rectangle(-72.2,-61.8,153.8,142), new cjs.Rectangle(-72.2,-61.4,148,141.6), new cjs.Rectangle(-72.2,-61,147.1,141.2), new cjs.Rectangle(-72.2,-60.6,146,140.8), new cjs.Rectangle(-72.2,-60.2,145,140.4), new cjs.Rectangle(-72.2,-59.8,144.9,140), new cjs.Rectangle(-72.3,-59.4,145,139.6), new cjs.Rectangle(-72.2,-58.3,144.9,138.5), new cjs.Rectangle(-72.3,-57.4,145,137.6), new cjs.Rectangle(-72.2,-58.3,144.9,138.6), rect=new cjs.Rectangle(-72.3,-59.4,145,139.6), rect, rect];


(lib.logo_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("Ak2F3QgagPgdgZIABAAQh0hjg1hFIgFgIIgCgBIgKgOIgBgCQgpAyhWBFQgWASgTALQgNAHgNgFQgWgGgZgLQhmgyg0gnQg7gvgmg1QgWgfgNggQgPgggEgiQgLhiA/g0QAnghA2gGQAdgEAaAEQAbgJAfgDQAjgEAjADQAWACAVAFQAjgZA0gGIAAAAIACAAIAKgBIACAAIADAAQAeg8A+gcQA/geBHAKQBSANAyAuQAkAgAZA2QAmgsAsgVIAAAAQA+gfBPANQBIAKAzAvQAPAOAMAPQAwAJAdAbQAXAVAQAiQAYgcAdgOQAegOAlABIgDgHIgCgNIAAgBIAAgBIgBgDIAAgBQgGg2AigcQAWgSAdgEQAhgDAZANQASAJAPASQAKgWAQgMIgBAAQAWgTAhgDQAdgEAZANQApATAGA2IAAADIABAOIAAAFIAHgIIA/gsIADgBIACgBIAIgDQA4gXA6ANQAxAJAjAkQAYAYARAlIAFAKIAAADQAKAZAGAcIAAABIACAPIAAAAQAEAlgEAqIgBALQgJBIgiBNQgeBDhLBnQgSAagTASQgLALgPgBQgaAAgfgGIAAAAQh+gXhDgcQhOghg5gvQgigdgZggIgaAVIgBAAIAEAIQABAFgKADQgIACgLgBQgqAZhDAeQgXAKgSAFQgMADgKgGQgRgKgTgQQgogjgcgcQgFAGgFACQgRAGgQAEQgiAhgoAfIgBAAIgBABQhGAyiJA9QgiAPgeAIIgLACQgMAAgLgHg");

	// animation
	this.instance = new lib.beam_light_0_mc();
	this.instance.setTransform(-220,0,1,1,30);

	this.instance.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(59).to({regX:-0.1,regY:0.1,scaleX:0.53,scaleY:0.53,x:-200.1},0).to({regX:0,regY:0,scaleX:1,scaleY:1,rotation:29.9,x:0},15).to({regX:0.1,regY:-0.1,scaleX:0.53,scaleY:0.53,rotation:30,x:200.1},15).wait(1));

	// graph
	this.instance_1 = new lib.logo_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(90));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-110,-40,220,80);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.instruction_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.instruction_1_mc_1();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.bg_large_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.full_screen_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// icon
	this.instance = new lib.full_screen_1_mc();

	this.instance_1 = new lib.full_screen_2_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

	// bg
	this.instance_2 = new lib.bg_small_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(2));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, rect];


(lib.free_games_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.free_games_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(39).to({y:-5},5).to({y:0},5).to({y:-5},5).to({y:0},5).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-60,-61,120,120), new cjs.Rectangle(-60,-62,120,120), new cjs.Rectangle(-60,-63,120,120), new cjs.Rectangle(-60,-64,120,120), new cjs.Rectangle(-60,-65,120,120), new cjs.Rectangle(-60,-64,120,120), new cjs.Rectangle(-60,-63,120,120), new cjs.Rectangle(-60,-62,120,120), new cjs.Rectangle(-60,-61,120,120), new cjs.Rectangle(-60,-60,120,120), new cjs.Rectangle(-60,-61,120,120), new cjs.Rectangle(-60,-62,120,120), new cjs.Rectangle(-60,-63,120,120), new cjs.Rectangle(-60,-64,120,120), new cjs.Rectangle(-60,-65,120,120), new cjs.Rectangle(-60,-64,120,120), new cjs.Rectangle(-60,-63,120,120), new cjs.Rectangle(-60,-62,120,120), new cjs.Rectangle(-60,-61,120,120), new cjs.Rectangle(-60,-60,120,120)];


(lib.free_games_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.free_games_3_mc();
	this.instance.setTransform(0,0,0.833,0.833);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// icon
	this.instance_1 = new lib.free_games_1_mc();
	this.instance_1.setTransform(0,0,0.833,0.833);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// bg
	this.instance_2 = new lib.bg_small_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.credits_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.credits_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.bg_small_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.back_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.back_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({x:10},5).to({x:-10},10).to({x:0},5).wait(1));

	// bg
	this.instance_1 = new lib.back_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(50));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-50,140,100);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-70,-50,142,100), new cjs.Rectangle(-70,-50,144,100), new cjs.Rectangle(-70,-50,146,100), new cjs.Rectangle(-70,-50,148,100), new cjs.Rectangle(-70,-50,150,100), new cjs.Rectangle(-70,-50,148,100), new cjs.Rectangle(-70,-50,146,100), new cjs.Rectangle(-70,-50,144,100), new cjs.Rectangle(-70,-50,142,100), new cjs.Rectangle(-70,-50,140,100), new cjs.Rectangle(-72,-50,142,100), new cjs.Rectangle(-74,-50,144,100), new cjs.Rectangle(-76,-50,146,100), new cjs.Rectangle(-78,-50,148,100), new cjs.Rectangle(-80,-50,150,100), new cjs.Rectangle(-78,-50,148,100), new cjs.Rectangle(-76,-50,146,100), new cjs.Rectangle(-74,-50,144,100), new cjs.Rectangle(-72,-50,142,100), new cjs.Rectangle(-70,-50,140,100)];


(lib.back_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.back_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(4));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-50,140,100);
p.frameBounds = [rect, rect, rect, rect];


(lib.preloader_9_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// indicator
	this.indicator_mc = new lib.preloader_6_mc();
	this.indicator_mc.setTransform(-130,-15);

	this.timeline.addTween(cjs.Tween.get(this.indicator_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-150,-35,300,70);
p.frameBounds = [rect];


(lib.InstructionScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.remove_btn = new lib.remove_btn();
	this.remove_btn.setTransform(750,50);
	new cjs.ButtonHelper(this.remove_btn, 0, 1, 2, false, new lib.remove_btn(), 3);

	this.timeline.addTween(cjs.Tween.get(this.remove_btn).wait(1));

	// text
	this.instance = new lib.instruction_2_mc();
	this.instance.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.instruction_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.parts_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// part
	this.instance = new lib.part_4_12_mc();
	this.instance.setTransform(178.5,-91);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// part
	this.instance_1 = new lib.part_4_11_mc();
	this.instance_1.setTransform(82.1,64.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// part
	this.instance_2 = new lib.part_4_10_mc();
	this.instance_2.setTransform(-76.6,85.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// part
	this.instance_3 = new lib.part_4_9_mc();
	this.instance_3.setTransform(-78,-158.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// part
	this.instance_4 = new lib.part_4_8_mc();
	this.instance_4.setTransform(-69.4,109.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// part
	this.instance_5 = new lib.part_4_7_mc();
	this.instance_5.setTransform(-78.2,-168.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// part
	this.instance_6 = new lib.part_4_6_mc();
	this.instance_6.setTransform(-41.7,45.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// part
	this.instance_7 = new lib.part_4_5_mc();
	this.instance_7.setTransform(137.3,-92.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// part
	this.instance_8 = new lib.part_4_4_mc();
	this.instance_8.setTransform(-28.1,-167.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// part
	this.instance_9 = new lib.part_4_3_mc();
	this.instance_9.setTransform(158.5,143.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

	// part
	this.instance_10 = new lib.part_4_2_mc();
	this.instance_10.setTransform(-91.5,127);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(1));

	// part
	this.instance_11 = new lib.part_4_1_mc();
	this.instance_11.setTransform(0,-35.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-441.5,-518.2,970,1011.5);
p.frameBounds = [rect];


(lib.parts_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// part
	this.instance = new lib.part_3_10_mc();
	this.instance.setTransform(-8.3,-74.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// part
	this.instance_1 = new lib.part_3_9_mc();
	this.instance_1.setTransform(-2.7,-15.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// part
	this.instance_2 = new lib.part_3_8_mc();
	this.instance_2.setTransform(-2.2,73);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// part
	this.instance_3 = new lib.part_3_7_mc();
	this.instance_3.setTransform(-4.6,9.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// part
	this.instance_4 = new lib.part_3_6_mc();
	this.instance_4.setTransform(3.3,-6.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// part
	this.instance_5 = new lib.part_3_5_mc();
	this.instance_5.setTransform(3.1,-31.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// part
	this.instance_6 = new lib.part_3_4_mc();
	this.instance_6.setTransform(5.1,-62.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// part
	this.instance_7 = new lib.part_3_3_mc();
	this.instance_7.setTransform(7.1,144.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// part
	this.instance_8 = new lib.part_3_2_mc();
	this.instance_8.setTransform(-5.1,49.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// part
	this.instance_9 = new lib.part_3_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-358.3,-424.7,715.4,919);
p.frameBounds = [rect];


(lib.parts_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// part
	this.instance = new lib.part_2_10_mc();
	this.instance.setTransform(3.6,-107.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// part
	this.instance_1 = new lib.part_2_9_mc();
	this.instance_1.setTransform(37.6,29.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// part
	this.instance_2 = new lib.part_2_8_mc();
	this.instance_2.setTransform(-26.9,-1.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// part
	this.instance_3 = new lib.part_2_7_mc();
	this.instance_3.setTransform(161.3,197.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// part
	this.instance_4 = new lib.part_2_6_mc();
	this.instance_4.setTransform(-71.1,14.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// part
	this.instance_5 = new lib.part_2_5_mc();
	this.instance_5.setTransform(88.3,59.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// part
	this.instance_6 = new lib.part_2_4_mc();
	this.instance_6.setTransform(-125.2,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// part
	this.instance_7 = new lib.part_2_3_mc();
	this.instance_7.setTransform(66.5,48.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// part
	this.instance_8 = new lib.part_2_2_mc();
	this.instance_8.setTransform(71.3,-25.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// part
	this.instance_9 = new lib.part_2_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-475.2,-457.1,986.6,1004.8);
p.frameBounds = [rect];


(lib.parts_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// part
	this.instance = new lib.part_1_10_mc();
	this.instance.setTransform(13.8,96.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// part
	this.instance_1 = new lib.part_1_9_mc();
	this.instance_1.setTransform(-4.9,-33.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// part
	this.instance_2 = new lib.part_1_8_mc();
	this.instance_2.setTransform(-4.2,-64.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// part
	this.instance_3 = new lib.part_1_7_mc();
	this.instance_3.setTransform(5.4,13.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// part
	this.instance_4 = new lib.part_1_6_mc();
	this.instance_4.setTransform(3.7,2.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// part
	this.instance_5 = new lib.part_1_5_mc();
	this.instance_5.setTransform(7.9,-52.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// part
	this.instance_6 = new lib.part_1_4_mc();
	this.instance_6.setTransform(-0.2,-76.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// part
	this.instance_7 = new lib.part_1_3_mc();
	this.instance_7.setTransform(0.1,-125.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// part
	this.instance_8 = new lib.part_1_2_mc();
	this.instance_8.setTransform(0,192.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// part
	this.instance_9 = new lib.part_1_1_mc();
	this.instance_9.setTransform(0,-6.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-354.9,-475.2,718.7,1018);
p.frameBounds = [rect];


(lib.location_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.body_location_0_4_mc();

	this.instance_1 = new lib.body_location_4_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AyOO6QnimLAAovQAAouHimLQHkmMKqAAQKsAAHiGMQHjGLAAIuQAAIvnjGLQniGLqsABQqqgBnkmLg");
	this.shape.setTransform(0,-7);

	this.timeline.addTween(cjs.Tween.get(this.shape).to({_off:true},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-165,-145,330,290);
p.frameBounds = [rect, rect];


(lib.location_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.body_location_0_3_mc();

	this.instance_1 = new lib.body_location_3_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AyOO6QnimLAAovQAAouHimLQHkmMKqAAQKsAAHiGMQHjGLAAIuQAAIvnjGLQniGLqsABQqqgBnkmLg");
	this.shape.setTransform(0,-7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(2));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-165,-145,330,290);
p.frameBounds = [rect, rect];


(lib.location_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.body_location_0_2_mc();

	this.instance_1 = new lib.body_location_2_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AyOO6QnimLAAovQAAouHimLQHkmMKqAAQKsAAHiGMQHjGLAAIuQAAIvnjGLQniGLqsABQqqgBnkmLg");
	this.shape.setTransform(0,-7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(2));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-165,-145,330,290);
p.frameBounds = [rect, rect];


(lib.location_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.body_location_0_1_mc();

	this.instance_1 = new lib.body_location_1_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AyOO6QnimLAAovQAAouHimLQHkmMKqAAQKsAAHiGMQHjGLAAIuQAAIvnjGLQniGLqsABQqqgBnkmLg");
	this.shape.setTransform(0,-7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(2));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-165,-145,330,290);
p.frameBounds = [rect, rect];


(lib.check_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.check_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.07,scaleY:1.07},14).to({scaleX:1,scaleY:1},15).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-60,140,120);
p.frameBounds = [rect, new cjs.Rectangle(-70.3,-60.3,140.6,120.6), new cjs.Rectangle(-70.6,-60.6,141.3,121.2), new cjs.Rectangle(-71,-60.9,142,121.9), new cjs.Rectangle(-71.3,-61.2,142.7,122.5), new cjs.Rectangle(-71.7,-61.5,143.4,123.1), new cjs.Rectangle(-72,-61.8,144.1,123.7), new cjs.Rectangle(-72.4,-62.1,144.9,124.3), new cjs.Rectangle(-72.8,-62.4,145.6,124.9), new cjs.Rectangle(-73.1,-62.7,146.3,125.5), new cjs.Rectangle(-73.5,-63.1,147.1,126.1), new cjs.Rectangle(-73.9,-63.4,147.8,126.7), new cjs.Rectangle(-74.2,-63.7,148.5,127.4), new cjs.Rectangle(-74.6,-64,149.2,128), new cjs.Rectangle(-75,-64.3,150,128.5), new cjs.Rectangle(-74.6,-63.9,149.2,128), new cjs.Rectangle(-74.2,-63.7,148.5,127.4), new cjs.Rectangle(-74,-63.4,148,126.9), new cjs.Rectangle(-73.6,-63.1,147.3,126.3), new cjs.Rectangle(-73.2,-62.8,146.5,125.7), new cjs.Rectangle(-72.9,-62.5,145.8,125.2), new cjs.Rectangle(-72.6,-62.2,145.2,124.6), new cjs.Rectangle(-72.3,-61.9,144.6,124), new cjs.Rectangle(-71.9,-61.7,143.9,123.4), new cjs.Rectangle(-71.6,-61.4,143.2,122.9), new cjs.Rectangle(-71.3,-61.1,142.6,122.3), new cjs.Rectangle(-70.9,-60.8,141.9,121.7), new cjs.Rectangle(-70.6,-60.5,141.3,121.2), new cjs.Rectangle(-70.3,-60.2,140.6,120.6), new cjs.Rectangle(-70,-60,140,120)];


(lib.CurtainScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.curtain_0_mc();
	this.body_mc.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-1200,0,3200,600);
p.frameBounds = [rect];


(lib.CopyrightScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// screen
	this.screen_mc = new lib.copyright_2_mc();
	this.screen_mc.setTransform(1000,600,1,1,0,0,0,600,300);

	this.timeline.addTween(cjs.Tween.get(this.screen_mc).wait(1));

	// bg
	this.instance = new lib.copyright_1_mc();
	this.instance.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.sound_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// icon
	this.instance = new lib.sound_1_mc();

	this.instance_1 = new lib.sound_2_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

	// bg
	this.instance_2 = new lib.bg_small_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(2));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, rect];


(lib.play_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.play_0_mc();
	this.instance.setTransform(0,0,0.842,0.842);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.95,scaleY:0.95},0).wait(1).to({scaleX:0.84,scaleY:0.84,alpha:0.801},0).wait(1).to({scaleX:0.95,scaleY:0.95,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, new cjs.Rectangle(-90,-90,180,180), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-90,-90,180,180)];


(lib.more_games_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.more_games_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApNOEQhXgBg9g9Qg9g+gBhWIAA1jQABhWA9g+QA9g9BXgBISbAAQBWABA+A9QA9A+ABBWIAAVjQgBBWg9A+Qg+A9hWABg");
	this.shape.setTransform(0,-9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-99,160,180);
p.frameBounds = [rect];


(lib.more_games_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.more_games_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(4));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-99,160,180);
p.frameBounds = [rect, rect, rect, rect];


(lib.logo_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.logo_0_mc();
	this.instance.setTransform(0,0,0.909,0.909);

	this.instance_1 = new lib.logo_1_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1,p:{scaleX:1,scaleY:1,alpha:1}}]},1).to({state:[{t:this.instance_1,p:{scaleX:0.909,scaleY:0.909,alpha:0.801}}]},1).to({state:[{t:this.instance_1,p:{scaleX:1,scaleY:1,alpha:1}}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-372.6,-230.8,472.7,461.7);
p.frameBounds = [rect, new cjs.Rectangle(-110,-40,220,80), new cjs.Rectangle(-100,-36.3,200,72.7), new cjs.Rectangle(-110,-40,220,80)];


(lib.instruction_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.instruction_0_mc();
	this.instance.setTransform(0,0,0.842,0.842);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.95,scaleY:0.95},0).wait(1).to({scaleX:0.84,scaleY:0.84,alpha:0.801},0).wait(1).to({scaleX:0.95,scaleY:0.95,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, new cjs.Rectangle(-90,-90,180,180), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-90,-90,180,180)];


(lib.free_games_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.free_games_0_mc();
	this.instance.setTransform(0,0,0.917,0.917);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:1,scaleY:1},0).wait(1).to({scaleX:0.92,scaleY:0.92,alpha:0.801},0).wait(1).to({scaleX:1,scaleY:1,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect, new cjs.Rectangle(-60,-60,120,120), new cjs.Rectangle(-55,-55,110,110), new cjs.Rectangle(-60,-60,120,120)];


(lib.credits_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.credits_0_mc();
	this.instance.setTransform(0,0,0.917,0.917);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:1,scaleY:1},0).wait(1).to({scaleX:0.92,scaleY:0.92,alpha:0.801},0).wait(1).to({scaleX:1,scaleY:1,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect, new cjs.Rectangle(-60,-60,120,120), new cjs.Rectangle(-55,-55,110,110), new cjs.Rectangle(-60,-60,120,120)];


(lib.PreloaderScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// logo
	this.logo_mc = new lib.preloader_5_mc();
	this.logo_mc.setTransform(400,260);

	this.timeline.addTween(cjs.Tween.get(this.logo_mc).wait(1));

	// play
	this.play_mc = new lib.preloader_12_mc();
	this.play_mc.setTransform(400,495);

	this.timeline.addTween(cjs.Tween.get(this.play_mc).wait(1));

	// indicator
	this.indicator_mc = new lib.preloader_9_mc();
	this.indicator_mc.setTransform(400,495);

	this.timeline.addTween(cjs.Tween.get(this.indicator_mc).wait(1));

	// bg
	this.bg_mc = new lib.preloader_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.bg_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.WelcomeScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400,920);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40,0.583,0.583);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690.1,40.1,0.583,0.583,0,0,0,0.1,0.1);

	this.freeGames_mc = new lib.free_games_btn();
	this.freeGames_mc.setTransform(400,820,0.727,0.727);
	new cjs.ButtonHelper(this.freeGames_mc, 0, 1, 2, false, new lib.free_games_btn(), 3);

	this.credits_btn = new lib.credits_btn();
	this.credits_btn.setTransform(590,550,0.727,0.727);
	new cjs.ButtonHelper(this.credits_btn, 0, 1, 2, false, new lib.credits_btn(), 3);

	this.instruction_btn = new lib.instruction_btn();
	this.instruction_btn.setTransform(400,700);
	new cjs.ButtonHelper(this.instruction_btn, 0, 1, 2, false, new lib.instruction_btn(), 3);

	this.play_btn = new lib.play_btn();
	this.play_btn.setTransform(710,510);
	new cjs.ButtonHelper(this.play_btn, 0, 1, 2, false, new lib.play_btn(), 3);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,40);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.play_btn},{t:this.instruction_btn},{t:this.credits_btn},{t:this.freeGames_mc},{t:this.fullScreen_mc},{t:this.sound_mc},{t:this.moreGames_btn}]}).wait(1));

	// title
	this.instance = new lib.animation_title_2_mc();
	this.instance.setTransform(400,440);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// decor
	this.instance_1 = new lib.lower_shadow_mc();
	this.instance_1.setTransform(-200,400);
	this.instance_1.alpha = 0.5;
	this.instance_1.cache(-2,-2,1204,204);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// heroes
	this.instance_2 = new lib.heroes_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// bg
	this.instance_3 = new lib.background_1_img();
	this.instance_3.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-262.6,-190.8,1262.7,1191.9);
p.frameBounds = [rect];


(lib.photoContainer_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// logo
	this.logotype_mc = new lib.logotype_mc();
	this.logotype_mc.setTransform(0,265,0.765,0.764);

	this.timeline.addTween(cjs.Tween.get(this.logotype_mc).wait(1));

	// decorTop
	this.decorTop_mc = new lib.decor_top_4_mc();

	this.timeline.addTween(cjs.Tween.get(this.decorTop_mc).wait(1));

	// parts
	this.parts_mc = new lib.parts_4_mc();

	this.timeline.addTween(cjs.Tween.get(this.parts_mc).wait(1));

	// decorBottom
	this.decorBottom_mc = new lib.decor_bottom_4_mc();

	this.timeline.addTween(cjs.Tween.get(this.decorBottom_mc).wait(1));

	// bg
	this.instance = new lib.background_2_img();
	this.instance.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-518.2,1200,1011.5);
p.frameBounds = [rect];


(lib.photoContainer_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// logo
	this.logotype_mc = new lib.logotype_mc();
	this.logotype_mc.setTransform(0,265,0.765,0.764);

	this.timeline.addTween(cjs.Tween.get(this.logotype_mc).wait(1));

	// decorTop
	this.decorTop_mc = new lib.decor_top_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.decorTop_mc).wait(1));

	// parts
	this.parts_mc = new lib.parts_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.parts_mc).wait(1));

	// decorBottom
	this.decorBottom_mc = new lib.decor_bottom_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.decorBottom_mc).wait(1));

	// bg
	this.instance = new lib.background_2_img();
	this.instance.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-424.7,1200,919);
p.frameBounds = [rect];


(lib.photoContainer_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// logo
	this.logotype_mc = new lib.logotype_mc();
	this.logotype_mc.setTransform(0,265,0.765,0.764);

	this.timeline.addTween(cjs.Tween.get(this.logotype_mc).wait(1));

	// decorTop
	this.decorTop_mc = new lib.decor_top_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.decorTop_mc).wait(1));

	// parts
	this.parts_mc = new lib.parts_2_mc();
	this.parts_mc.setTransform(-1,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.parts_mc).wait(1));

	// decorBottom
	this.decorBottom_mc = new lib.decor_bottom_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.decorBottom_mc).wait(1));

	// bg
	this.instance = new lib.background_2_img();
	this.instance.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-457.6,1200,1004.8);
p.frameBounds = [rect];


(lib.photoContainer_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// logo
	this.logotype_mc = new lib.logotype_mc();
	this.logotype_mc.setTransform(0,265,0.765,0.764);

	this.timeline.addTween(cjs.Tween.get(this.logotype_mc).wait(1));

	// decorTop
	this.decorTop_mc = new lib.decor_top_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.decorTop_mc).wait(1));

	// parts
	this.parts_mc = new lib.parts_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.parts_mc).wait(1));

	// decorBottom
	this.decorBottom_mc = new lib.decor_bottom_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.decorBottom_mc).wait(1));

	// bg
	this.instance = new lib.background_2_img();
	this.instance.setTransform(-600,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-475.2,1200,1018);
p.frameBounds = [rect];


(lib.locations_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_64 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(64).call(this.frame_64).wait(1));

	// location_4
	this.location_4 = new lib.location_4_mc();
	this.location_4.setTransform(170,135);
	this.location_4.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.location_4).wait(49).to({regX:0.1,scaleX:0.61,scaleY:0.61,x:170.1},0).to({regY:0.1,scaleX:1.03,scaleY:1.03,y:135.1,alpha:0.672},10).to({regX:0,regY:0,scaleX:1,scaleY:1,x:170,y:135,alpha:1},5).wait(1));

	// location_3
	this.location_3 = new lib.location_3_mc();
	this.location_3.setTransform(-170,135);
	this.location_3.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.location_3).wait(39).to({regX:-0.1,scaleX:0.61,scaleY:0.61},0).to({regY:0.1,scaleX:1.03,scaleY:1.03,x:-170.1,y:135.1,alpha:0.672},10).to({regX:0,regY:0,scaleX:1,scaleY:1,x:-170,y:135,alpha:1},5).wait(11));

	// location_2
	this.location_2 = new lib.location_2_mc();
	this.location_2.setTransform(170,-135);
	this.location_2.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.location_2).wait(29).to({regX:0.1,scaleX:0.61,scaleY:0.61,x:170.1},0).to({regY:-0.1,scaleX:1.03,scaleY:1.03,y:-135.1,alpha:0.672},10).to({regX:0,regY:0,scaleX:1,scaleY:1,x:170,y:-135,alpha:1},5).wait(21));

	// location_1
	this.location_1 = new lib.location_1_mc();
	this.location_1.setTransform(-170,-135);
	this.location_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.location_1).wait(19).to({regX:-0.1,scaleX:0.61,scaleY:0.61},0).to({regX:-0.2,regY:-0.1,scaleX:1.03,scaleY:1.03,x:-170.2,y:-135.1,alpha:0.672},10).to({regX:0,regY:0,scaleX:1,scaleY:1,x:-170,y:-135,alpha:1},5).wait(31));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-335,-280,670,560);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-339.9,-284.3,675,564.4), new cjs.Rectangle(-339,-283.5,674,563.5), new cjs.Rectangle(-337.9,-282.6,673,562.6), new cjs.Rectangle(-336.9,-281.6,672,561.7), new cjs.Rectangle(-335.9,-280.8,670.9,560.9), rect=new cjs.Rectangle(-335,-280,670,560), rect, rect, rect, rect, new cjs.Rectangle(-335,-284.3,675,564.4), new cjs.Rectangle(-335,-283.5,674,563.5), new cjs.Rectangle(-335,-282.6,673,562.6), new cjs.Rectangle(-335,-281.6,672,561.7), new cjs.Rectangle(-335,-280.8,671,560.9), rect=new cjs.Rectangle(-335,-280,670,560), rect, rect, rect, rect, new cjs.Rectangle(-339.9,-280,675,564.4), new cjs.Rectangle(-339,-280,674,563.6), new cjs.Rectangle(-338,-280,673,562.6), new cjs.Rectangle(-336.9,-280,672,561.8), new cjs.Rectangle(-335.9,-280,671,560.9), rect=new cjs.Rectangle(-335,-280,670,560), rect, rect, rect, rect, new cjs.Rectangle(-335,-280,675,564.4), new cjs.Rectangle(-335,-280,674,563.6), new cjs.Rectangle(-335,-280,673,562.6), new cjs.Rectangle(-335,-280,672,561.8), new cjs.Rectangle(-335,-280,671,560.9), new cjs.Rectangle(-335,-280,670,560)];


(lib.check_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.check_1_mc();
	this.instance.alpha = 0.012;

	this.instance_1 = new lib.check_2_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-60,140,120);
p.frameBounds = [rect, rect];


(lib.SelectionScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400,900,0.875,0.875);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40,0.583,0.583);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690.1,40.1,0.583,0.583,0,0,0,0.1,0.1);

	this.instruction_btn = new lib.instruction_btn();
	this.instruction_btn.setTransform(400,700);
	new cjs.ButtonHelper(this.instruction_btn, 0, 1, 2, false, new lib.instruction_btn(), 3);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,-50);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.instruction_btn},{t:this.fullScreen_mc},{t:this.sound_mc},{t:this.moreGames_btn}]}).wait(1));

	// locations
	this.locations_mc = new lib.locations_mc();
	this.locations_mc.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.locations_mc).wait(1));

	// decor
	this.instance = new lib.lower_shadow_mc();
	this.instance.setTransform(-200,400);
	this.instance.alpha = 0.199;
	this.instance.cache(-2,-2,1204,204);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.background_1_img();
	this.instance_1.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-262.6,-280.8,1262.7,1251.8);
p.frameBounds = [rect];


(lib.drawing_mode_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.check_mc();
	this.check_mc.setTransform(0,0,0.833,0.833);

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// graph
	this.animation_mc = new lib.animation_pipet_mc();

	this.timeline.addTween(cjs.Tween.get(this.animation_mc).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokH0IAAvnIRJAAIAAPng");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-58.2,-50,116.5,100);
p.frameBounds = [rect];


(lib.drawing_mode_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.check_mc();
	this.check_mc.setTransform(0,0,0.833,0.833);

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// color
	this.color_mc = new lib.size_brush_mc();
	this.color_mc.setTransform(0,0,0.8,0.8);

	this.timeline.addTween(cjs.Tween.get(this.color_mc).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF00FF").s().p("AkqEmQh5h4AAiuQAAivB5h7QB9h4CtgBQCuABB4B4QB+B7AACvQAACuh+B4Qh4B+iuAAQitAAh9h+g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// bg
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(51,51,51,0.008)").s().p("AnzGPIAAsdIPnAAIAAMdg");

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-58.2,-50,116.5,100);
p.frameBounds = [rect];


(lib.drawing_mode_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.check_mc();
	this.check_mc.setTransform(0,0,0.666,0.667);

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// color
	this.color_mc = new lib.size_brush_mc();
	this.color_mc.setTransform(0,0,0.6,0.6);

	this.timeline.addTween(cjs.Tween.get(this.color_mc).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF00FF").s().p("AjjDgQhchcAAiEQAAiFBcheQBghcCDAAQCEAABcBcQBgBeAACFQAACEhgBcQhcBfiEAAQiDAAhghfg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// bg
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(51,51,51,0.008)").s().p("AnzErIAApVIPnAAIAAJVg");

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-40,100,80);
p.frameBounds = [rect];


(lib.drawing_mode_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.check_mc();
	this.check_mc.setTransform(0,0,0.458,0.458);

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// color
	this.color_mc = new lib.size_brush_mc();
	this.color_mc.setTransform(0,0,0.4,0.4);

	this.timeline.addTween(cjs.Tween.get(this.color_mc).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF00FF").s().p("AibCaQg/hAAAhaQAAhbA/hBQBBg+BagBQBaABA/A+QBCBBAABbQAABahCBAQg/BChagBQhaABhBhCg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// bg
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(51,51,51,0.008)").s().p("AnzDHIAAmNIPnAAIAAGNg");

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-27.5,100,55);
p.frameBounds = [rect];


(lib.drawing_mode_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.check_mc();
	this.check_mc.setTransform(0,0,0.291,0.292);

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// color
	this.color_mc = new lib.size_brush_mc();
	this.color_mc.setTransform(0,0,0.2,0.2);

	this.timeline.addTween(cjs.Tween.get(this.color_mc).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF00FF").s().p("AhUBUQgjgjABgxQgBgxAjgjQAkgjAwAAQAxAAAiAjQAkAjAAAxQAAAxgkAjQgiAkgxAAQgwAAgkgkg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// bg
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(51,51,51,0.008)").s().p("AnzBjIAAjFIPnAAIAADFg");

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-17.5,100,35);
p.frameBounds = [rect];


(lib.drawing_mode_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.check_mc();
	this.check_mc.setTransform(0,0,0.208,0.208);

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// color
	this.color_mc = new lib.size_brush_mc();
	this.color_mc.setTransform(0,0,0.1,0.1);

	this.timeline.addTween(cjs.Tween.get(this.color_mc).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF00FF").s().p("AgxAwQgTgTgBgdQABgcATgVQAWgTAbgBQAdABATATQAWAVAAAcQAAAdgWATQgTAWgdAAQgbAAgWgWg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// bg
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(51,51,51,0.008)").s().p("AnzBjIAAjFIPnAAIAADFg");

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-12.5,100,25);
p.frameBounds = [rect];


(lib.drawing_mode_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.check_mc();
	this.check_mc.setTransform(0,0,0.833,0.833);

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// graph
	this.instance = new lib.animation_eraser_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokH0IAAvnIRJAAIAAPng");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-58.2,-50,116.5,100);
p.frameBounds = [rect];


(lib.drawing_modes_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mode_1_mc
	this.mode_1_mc = new lib.drawing_mode_1_mc();
	this.mode_1_mc.setTransform(70,180);

	this.timeline.addTween(cjs.Tween.get(this.mode_1_mc).wait(1));

	// mode_2_mc
	this.mode_2_mc = new lib.drawing_mode_2_mc();
	this.mode_2_mc.setTransform(70,205);

	this.timeline.addTween(cjs.Tween.get(this.mode_2_mc).wait(1));

	// mode_3_mc
	this.mode_3_mc = new lib.drawing_mode_3_mc();
	this.mode_3_mc.setTransform(70,245);

	this.timeline.addTween(cjs.Tween.get(this.mode_3_mc).wait(1));

	// mode_4_mc
	this.mode_4_mc = new lib.drawing_mode_4_mc();
	this.mode_4_mc.setTransform(70,305);

	this.timeline.addTween(cjs.Tween.get(this.mode_4_mc).wait(1));

	// mode_5_mc
	this.mode_5_mc = new lib.drawing_mode_5_mc();
	this.mode_5_mc.setTransform(70,385);

	this.timeline.addTween(cjs.Tween.get(this.mode_5_mc).wait(1));

	// mode_6_mc
	this.mode_6_mc = new lib.drawing_mode_6_mc();
	this.mode_6_mc.setTransform(70,470,0.9,0.9);

	this.timeline.addTween(cjs.Tween.get(this.mode_6_mc).wait(1));

	// mode_0_mc
	this.mode_0_mc = new lib.drawing_mode_0_mc();
	this.mode_0_mc.setTransform(70,130,0.9,0.9);

	this.timeline.addTween(cjs.Tween.get(this.mode_0_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(11.7,85,116.6,430);
p.frameBounds = [rect];


(lib.panel_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// drawingMode
	this.drawingModes_mc = new lib.drawing_modes_mc();

	this.timeline.addTween(cjs.Tween.get(this.drawingModes_mc).wait(1));

	// colorBar
	this.colorBar_mc = new lib.color_bar_mc();
	this.colorBar_mc.setTransform(670,90);

	this.timeline.addTween(cjs.Tween.get(this.colorBar_mc).wait(1));

	// bg
	this.instance = new lib.bg_panel_mc();
	this.instance.setTransform(730,300);

	this.instance_1 = new lib.bg_panel_mc();
	this.instance_1.setTransform(70,300);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,70,800,460);
p.frameBounds = [rect];


(lib.LocationScreen_4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.photo_btn = new lib.photo_btn();
	this.photo_btn.setTransform(730,530,0.75,0.75);
	new cjs.ButtonHelper(this.photo_btn, 0, 1, 2, false, new lib.photo_btn(), 3);

	this.back_btn = new lib.back_btn();
	this.back_btn.setTransform(70,555,0.714,0.714);
	new cjs.ButtonHelper(this.back_btn, 0, 1, 2, false, new lib.back_btn(), 3);

	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400,800);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(765,40,0.583,0.583);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(695.1,40.1,0.583,0.583,0,0,0,0.1,0.1);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(90,40,0.85,0.849);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.fullScreen_mc},{t:this.sound_mc},{t:this.moreGames_btn},{t:this.back_btn},{t:this.photo_btn}]}).wait(1));

	// panel
	this.panel_mc = new lib.panel_mc();

	this.timeline.addTween(cjs.Tween.get(this.panel_mc).wait(1));

	// photoContainer
	this.photoContainer_mc = new lib.photoContainer_4_mc();
	this.photoContainer_mc.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.photoContainer_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-226.7,-218.2,1226.8,1099.3);
p.frameBounds = [rect];


(lib.LocationScreen_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.photo_btn = new lib.photo_btn();
	this.photo_btn.setTransform(730,530,0.75,0.75);
	new cjs.ButtonHelper(this.photo_btn, 0, 1, 2, false, new lib.photo_btn(), 3);

	this.back_btn = new lib.back_btn();
	this.back_btn.setTransform(70,555,0.714,0.714);
	new cjs.ButtonHelper(this.back_btn, 0, 1, 2, false, new lib.back_btn(), 3);

	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400,800);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(765,40,0.583,0.583);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(695.1,40.1,0.583,0.583,0,0,0,0.1,0.1);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(90,40,0.85,0.849);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.fullScreen_mc},{t:this.sound_mc},{t:this.moreGames_btn},{t:this.back_btn},{t:this.photo_btn}]}).wait(1));

	// panel
	this.panel_mc = new lib.panel_mc();

	this.timeline.addTween(cjs.Tween.get(this.panel_mc).wait(1));

	// photoContainer
	this.photoContainer_mc = new lib.photoContainer_3_mc();
	this.photoContainer_mc.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.photoContainer_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-226.7,-156,1226.8,1037.1);
p.frameBounds = [rect];


(lib.LocationScreen_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.photo_btn = new lib.photo_btn();
	this.photo_btn.setTransform(730,530,0.75,0.75);
	new cjs.ButtonHelper(this.photo_btn, 0, 1, 2, false, new lib.photo_btn(), 3);

	this.back_btn = new lib.back_btn();
	this.back_btn.setTransform(70,555,0.714,0.714);
	new cjs.ButtonHelper(this.back_btn, 0, 1, 2, false, new lib.back_btn(), 3);

	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400,800);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(765,40,0.583,0.583);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(695.1,40.1,0.583,0.583,0,0,0,0.1,0.1);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(90,40,0.85,0.849);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.fullScreen_mc},{t:this.sound_mc},{t:this.moreGames_btn},{t:this.back_btn},{t:this.photo_btn}]}).wait(1));

	// panel
	this.panel_mc = new lib.panel_mc();

	this.timeline.addTween(cjs.Tween.get(this.panel_mc).wait(1));

	// photoContainer
	this.photoContainer_mc = new lib.photoContainer_2_mc();
	this.photoContainer_mc.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.photoContainer_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-226.7,-157.6,1226.8,1038.7);
p.frameBounds = [rect];


(lib.LocationScreen_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.photo_btn = new lib.photo_btn();
	this.photo_btn.setTransform(730,530,0.75,0.75);
	new cjs.ButtonHelper(this.photo_btn, 0, 1, 2, false, new lib.photo_btn(), 3);

	this.back_btn = new lib.back_btn();
	this.back_btn.setTransform(70,555,0.714,0.714);
	new cjs.ButtonHelper(this.back_btn, 0, 1, 2, false, new lib.back_btn(), 3);

	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400,800);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(765,40,0.583,0.583);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(695.1,40.1,0.583,0.583,0,0,0,0.1,0.1);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(90,40,0.85,0.849);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.fullScreen_mc},{t:this.sound_mc},{t:this.moreGames_btn},{t:this.back_btn},{t:this.photo_btn}]}).wait(1));

	// panel
	this.panel_mc = new lib.panel_mc();

	this.timeline.addTween(cjs.Tween.get(this.panel_mc).wait(1));

	// photoContainer
	this.photoContainer_mc = new lib.photoContainer_1_mc();
	this.photoContainer_mc.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.photoContainer_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-226.7,-175.2,1226.8,1056.2);
p.frameBounds = [rect];


(lib.storage_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(20));

	// storage
	this.text = new cjs.Text("storage", "64px 'Arial'", "#FF0000");
	this.text.lineHeight = 74;
	this.text.lineWidth = 252;
	this.text.setTransform(2,2);

	this.instance = new lib.PreloaderScreen();

	this.instance_1 = new lib.CopyrightScreen();

	this.instance_2 = new lib.WelcomeScreen();

	this.instance_3 = new lib.SelectionScreen();

	this.instance_4 = new lib.LocationScreen_1();

	this.instance_5 = new lib.LocationScreen_2();

	this.instance_6 = new lib.LocationScreen_3();

	this.instance_7 = new lib.LocationScreen_4();

	this.instance_8 = new lib.InstructionScreen();

	this.instance_9 = new lib.Cursor();
	this.instance_9.setTransform(185,50);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(115.1,50,0.583,0.583,0,0,0,0.1,0);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(45.1,50,0.583,0.583,0,0,0,0.1,0);

	this.instance_10 = new lib.CurtainScreen();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.text}]}).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[{t:this.instance_8}]},1).to({state:[{t:this.sound_mc},{t:this.fullScreen_mc},{t:this.instance_9}]},1).to({state:[{t:this.instance_10}]},1).to({state:[]},1).wait(8));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,256.5,75.5);
p.frameBounds = [rect, rect=new cjs.Rectangle(-200,0,1200,600), rect, new cjs.Rectangle(-262.6,-190.8,1262.7,1191.9), new cjs.Rectangle(-262.6,-280.8,1262.7,1251.8), new cjs.Rectangle(-226.7,-175.2,1226.8,1056.2), new cjs.Rectangle(-226.7,-157.6,1226.8,1038.7), new cjs.Rectangle(-226.7,-156,1226.8,1037.1), new cjs.Rectangle(-226.7,-218.2,1226.8,1099.3), new cjs.Rectangle(-200,0,1200,600), new cjs.Rectangle(10,15,210,70), new cjs.Rectangle(-1200,0,3200,600), rect=null, rect, rect, rect, rect, rect, rect, rect];


// stage content:
(lib.storage = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// storage
	this.instance = new lib.storage_1();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(400,300,256.5,75.5);
p.frameBounds = [rect];

})(lib = lib||{}, images = images||{}, createjs = createjs||{}, ss = ss||{});
var lib, images, createjs, ss;
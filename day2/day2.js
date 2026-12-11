var robotProgram =
	"bvboobvrobrovvvyvrorovrobrooyvvyboorbybbyrrorvoorobboryorbyrvvvbovvboovvrobrovooyrvbvboorrvvyybvvrobyroyrrvvvorobororrrobvyovobyryrroovvorobooyororoyoooryrbvobroyyoovorrbroryryoyvbvoryvvovvoovoryooorbvorryoovvvovoooyoyrvoyybvoboooorrrbrborrrrroyoooryvorryyvrvrovvvorovorvorrrrroyroyobvvvobryyovyyrrbyrbyorrrooyryyoovobbrrooovorovvbbbrrboovybvyoyrrorobobvrbvoorroyoorrvrrrvrvrooroorvvrobvvoobvvoovyvyyorrobvrovyroovovovrorvvorbvovbrovvrorovoryvvoorvovrrovbvbbyvbrborrrborbvrbrorvovrrbrvrvrvoorbbvrobvobvoroorrooorbrovoobooybobvvbyyrvovvrvrvoovoroobrrrryovrooyrvvrryrvrrrovovoborvyvbooooooryroybryrovvyobrboboorvryyvbobvrrrooroovbybbvorobboooryobvorovroorrvroyobvvoovobooooroyoyovrboobovrvybyrroryoryyyooovvyoovrrroyovvobvobvrvbvbbvbvvroyboororooyrvvorrvyybyrorovyrvooorrovbovybboovrboovvvrvborrorvvrorobvrboybovvoobvvoovyryryyyorvrvovvbrvovbvybbvvvbrvvovvvorbbrorrryvrbooyybyoovrvbyvboovorvbborvoobvoovrrvrvrrbrvbbovryrbvvooovroorovroyborbrrorvyvrrbbrbvvrrvyobryovrbyvrrrooo";

var robotProgram2 = "vbgyor";

var positionPattern = "roygbv";

var patternArray = [...positionPattern];

var getMatch = (programPosition, positionIndex, walkedPositions) => {
	return patternArray.findIndex((patternStep, patternStepIndex) => {
		if (
			programPosition === patternStep &&
			!walkedPositions.includes(patternStepIndex) &&
			patternStepIndex > walkedPositions[walkedPositions.length - 1]
		) {
			return true;
		} else {
			return false;
		}
	});
};

var calculateMovement = (program) => {
	var walkedPositions = [0];
	var startingPoint = 0;

	[...program].forEach((position, index) => {
		var getPositionMatch = () => {
			var match = getMatch(position, index, walkedPositions);

			if (match && match > 0 && match <= patternArray.length) {
				walkedPositions = [...walkedPositions, match];
				startingPoint += match - startingPoint;
			} else {
				patternArray = [...patternArray, ...positionPattern];
				getPositionMatch();
			}
		};

		getPositionMatch();
	});
	console.log("paces", startingPoint);
};

calculateMovement(robotProgram);

// Part 2

//var positionPattern = 'roygbv';

var positionPriority = {
	r: 1,
	v: 2,
	b: 3,
	g: 4,
	y: 5,
	o: 6,
};

var reordered = [...robotProgram].sort(
	(a, b) => positionPriority[a] - positionPriority[b],
);

console.log(reordered);

calculateMovement(reordered);

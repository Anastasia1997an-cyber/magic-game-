from pathlib import Path
import sys
p=Path(sys.argv[1])/'game.html';s=p.read_text();a="if(settleOverflow())paint();\n},4500);";b="if(storyState?.tale||toyRoom?.rider||actionState?.food||actionState?.jumping||actionState?.ride||stage.querySelector('.nannyScene,.recordingStory'))return;\n if(settleOverflow())paint();\n},4500);";assert s.count(a)==1;s=s.replace(a,b);p.write_text(s)

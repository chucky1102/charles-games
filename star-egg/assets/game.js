
import * as T from './three.module.min.js';
const $=id=>document.getElementById(id),world=['青草岛','云朵城','冰晶峰','熔岩谷','星环海','太阳神殿','樱花庭','深海宫','雷霆堡','极光天穹'],hue=[0xb2ef57,0xffb5da,0x58dfff,0xff7544,0xbc95ff,0xffd332,0xff87a9,0x32e4c9,0x809bff,0x91ffe1],need=[],key='petYard.guest.v5';
const ranks=['普通','优良','稀有','史诗','传说'],colors=['#58687a','#167646','#176cc1','#863aba','#bc500a'],odds=[[63,24,9,3,1],[37,32,19,9,3],[12,24,32,24,8]],bands=['低空','中空','高空'],bases=[1,16,51,151,451,1351,4051,12151,36451,109351,328051];
const species=["嫩芽鸡", "草籽鼠", "栗子松鼠", "奶油兔", "苔藓蛙", "果园犬", "蜂蜜熊", "牧场牛", "棉花羊", "金盏蜂", "蘑菇龟", "豆芽鸭", "榛果鹿", "松果猬", "竹叶熊猫", "斑尾浣熊", "风铃雀", "薄荷猫", "月桂狼", "蜜桃狐", "翡翠蝶", "葡萄蜥", "花冠鸮", "玫瑰马", "古树鹿", "四叶龙", "森林狮", "晨露独角兽", "金翅凤", "萤光九尾狐", "棉团羊", "绒云兔", "汽水鸽", "飞行鸭", "彩虹雀", "风筝鼠", "航空犬", "软糖熊", "天空鹅", "雨滴蛙", "气球猫", "晴天燕", "铃兰鹤", "星羽鸮", "泡泡鲸", "蓝天蝶", "卷云狐", "飞艇龟", "飞马", "白昼狮", "凌风鹰", "月翼鹿", "云帆鲲", "流光孔雀", "幻彩独角兽", "天穹龙", "彩虹凤", "风神狼", "圣翼鲸", "王座天马", "雪团兔", "奶雪貂", "霜花猫", "灰羽企鹅", "冰川海豹", "雪原犬", "银毛狼", "冰角羊", "冰晶鹿", "极地熊", "雪松鸮", "蓝晶龟", "冻湖鱼", "雪顶狐", "滑冰鸭", "冰锥猬", "霜牙虎", "冰河鲸", "雪暴鹰", "冰刃鲨", "霜翼蝶", "白夜狮", "极昼马", "冰铠蜥", "冰魄龙", "霜雪九尾狐", "极地凤", "水晶独角兽", "冰冠海象", "永冬麒麟", "炭球鼠", "辣椒蜥", "烟灰蝠", "炉火蛙", "熔岩犬", "火苗鸡", "火山龟", "余烬狐", "爆米花羊", "熔铁牛", "炽尾猫", "岩甲猬", "灼翼鹰", "琥珀虎", "焦糖熊", "火晶蝎", "火花蜂", "岩浆蛇", "烈焰马", "红莲狮", "火纹蝶", "焰角鹿", "烈日狼", "燃羽孔雀", "熔核龙", "不死凤", "炎帝麒麟", "地心九尾狐", "炽焰神牛", "火山之王狮", "陨星鼠", "月光兔", "点点萤", "水星鱼", "星斑猫", "彗尾犬", "卫星龟", "银河鲸", "星尘蝠", "星轨鸭", "夜航鸮", "新月狐", "黑洞鲨", "轨道蜂", "星图鹿", "飞碟水母", "蓝月狼", "星云蝶", "星砂鳐", "晚星马", "星盘蛇", "星座狮", "星核鹰", "引力章鱼", "星环鲲", "超新星龙", "星后凤", "月冕独角兽", "天幕孔雀", "碎星麒麟", "沙丘蜥", "椰枣鼠", "晒太阳猫", "金羽雀", "沙海蛇", "绿洲蛙", "陶罐龟", "沙金狐", "暖阳羊", "圣甲虫", "日光犬", "小麦牛", "神殿鹤", "砂岩蝎", "金鬃马", "赤金鹰", "荷花鳄", "琉璃蜂", "耀日虎", "天秤狼", "太阳蝶", "宝石孔雀", "神谕鸮", "黄金鹿", "晨曦狮", "太阳神龙", "赤羽凤", "金角麒麟", "日冕独角兽", "圣光天马", "花瓣兔", "桃花雀", "红豆鼠", "樱雨蛙", "团子猫", "糯米犬", "纸伞鸭", "春溪鱼", "花蜜蜂", "竹林熊猫", "牡丹蝶", "茶香浣熊", "灯笼狐", "抹茶龟", "雪樱鹿", "风铃鹤", "绣球羊", "神社鸮", "夜樱蝠", "花火狼", "和风孔雀", "玉簪蛇", "花灵马", "樱桃松鼠", "樱神九尾狐", "花朝凤", "繁花龙", "月下麒麟", "千瓣独角兽", "春神白虎", "泡沫鱼", "砂砾蟹", "海草龟", "小丑鱼", "水滴水母", "扇贝海豹", "珊瑚虾", "海盐企鹅", "海星章鱼", "潮汐鳐", "靛蓝鲸", "海葵蛇", "珍珠海马", "银鳍鲨", "发光水母", "海带海象", "海螺蟹", "泡泡海豚", "深海乌贼", "灯笼鱼", "宝石龙虾", "水晶鲸", "暗礁鳄", "海渊鲨", "海皇龙", "沧海鲲", "潮汐神龟", "深海巨章鱼", "海王三叉戟鲸", "旋涡雷鳐", "电火鼠", "雨燕", "灰烬犬", "静电猫", "铜齿蝠", "雷雨蛙", "电弧蜂", "装甲龟", "雨林蜥", "电缆蛇", "雷角羊", "机芯雀", "闪光豹", "霹雳鹰", "金属蝎", "暴雨鳄", "脉冲兔", "铁甲牛", "霆光狼", "机甲鲨", "磁暴狮", "迅电马", "风雷虎", "电离蝶", "雷神龙", "天罚麒麟", "闪电凤", "苍雷独角兽", "雷霆神鹰", "风暴九尾狐", "流萤兔", "冰灯鱼", "极夜企鹅", "晨光貂", "棱镜猫", "荧光蛙", "极星鲸", "星霜鹿", "霓虹狐", "虹光蝶", "幻月鸮", "北斗熊", "云海鲲", "晶羽鹤", "月蚀狼", "霞光孔雀", "冰焰虎", "幻影蝠", "星空鳐", "绚彩天马", "光谱海豚", "天河水母", "彩冠狮", "暮光凤凰鸟", "永恒麒麟", "天极九尾狐", "极光独角兽", "创世凤", "天穹神龙", "星界圣鲲"];
world.push(...["萤菇谷", "琥珀沙海", "发条都", "翠竹仙山", "糖霜乐园", "风帆群岛", "月影古堡", "旋律剧场", "星穹观测站", "万龙天阙", "蜂蜜花原", "浮莲水乡", "风车牧野", "珊瑚灯塔", "枫火山庄", "翡翠矿洞", "绒雪小镇", "夜市灯河", "蔚蓝空港", "曜石神殿", "柠檬海岸", "琉璃雨城", "沙暴竞技场", "幽兰蝶谷", "极昼冰港", "赤铜铁路", "幽灵船坞", "水墨书院", "彩虹峡湾", "星砂钟楼", "玫瑰王庭", "熔金铸炉", "悬空棋局", "星际农场", "月桂圣泉", "霓虹都市", "赤环行星", "虚空裂谷", "创世方舟", "永恒星冠"]);
species.push(...["苔帽鼠", "果冻蛙", "伞裙兔", "木耳猫", "菌丝雀", "孢子甲虫", "灯芯鹿", "菇斑龟", "银点蜥", "幽蓝蝶", "菌盖熊", "青伞鸭", "夜巡鸮", "琉璃萤", "森雾狼", "光斑蛇", "荧伞蜂", "星露羊", "月斑虎", "翡翠孔雀", "幽影蝠", "迷路精灵狐", "露珠鲸", "菌丝鹿", "万灯龙", "梦林九尾狐", "星菌麒麟", "雾海鲲", "萤火女王蜂", "长夜独角兽", "沙团鼠", "枣椰兔", "黄沙蜥", "驼铃羊", "石纹龟", "砂岩猫", "沙刺猬", "日浴蛇", "碎金蝎", "椰林猴", "沙燕", "旅商犬", "金沙甲虫", "绿洲鳄", "沙暴鸮", "壁画牛", "琥珀鹰", "驼峰熊", "沙漏狐", "流沙鲸", "沙丘狼", "秘宝狮", "金面孔雀", "风蚀龙", "日蚀圣甲虫", "法老猫", "瀚海麒麟", "琥珀神鹰", "金字塔巨蛇", "绿洲天马", "铜片鸡", "扳手鼠", "机油鸭", "螺帽龟", "齿轮犬", "铁皮蛙", "汽笛兔", "锅炉牛", "齿条蜥", "钟摆猫", "铜铃鸽", "发条熊", "扇叶蜂", "铆钉鲨", "报时鸮", "蒸汽鲸", "时针蛇", "轮轴羊", "黄铜巨蟹", "齿轮狐", "逆时鹿", "飞艇鹰", "星盘蝶", "午夜狼", "永动机龙", "钟楼凤", "时空守护狮", "机械九尾狐", "秒针独角兽", "蒸汽巨鲲", "竹笋鼠", "粽叶兔", "山涧蛙", "芦苇鸭", "青团雀", "翠竹龟", "山茶猫", "毛竹熊猫", "竹筏犬", "玉叶蝶", "春笋鸡", "云台猴", "青瓦鸮", "紫竹鹿", "雾松鹤", "竹影蛇", "玉壶鱼", "青瓷羊", "翡翠虎", "山岚狐", "飞檐燕", "水墨鲸", "道观熊", "清风马", "竹海神龙", "翡翠麒麟", "玉笛凤", "千山白鹤", "茶山九尾狐", "太极熊猫", "糖豆鼠", "饼干犬", "布丁鸡", "糯米兔", "果糖蛙", "奶糖鸭", "焦糖奶熊", "蓝莓羊", "奶酪猫", "曲奇龟", "糖纸蝶", "苏打鱼", "蛋挞鸮", "软糖海豹", "蜜饯狐", "冰沙企鹅", "果冻鲸", "甜甜圈蜂", "可可狮", "千层鹿", "夹心鲨", "棉糖孔雀", "奶昔马", "糖果狼", "蛋糕城堡龙", "彩糖独角兽", "草莓九尾狐", "甜心彩凤", "雪糕麒麟", "巧克力巨鲲", "甲板鼠", "水手鸭", "贝壳龟", "浪花犬", "船锚猫", "浮标鱼", "木桶蟹", "蓝帆鸽", "海图兔", "海盐鹅", "独眼鲨", "铜币猴", "珊瑚蝎", "舵手熊", "深蓝章鱼", "远航鲸", "鹦羽雀", "风帆海豹", "船长狐", "宝箱鳄", "桅杆鹰", "鲸骨蛇", "海盗虎", "黑旗狼", "沉船巨鲲", "黄金舵龙", "风暴海象", "碧海独角兽", "日落凤", "海神三叉戟鲨", "南瓜鼠", "蜡烛猫", "斗篷蛙", "墓园鸮", "糖罐兔", "黑夜蝠", "庭院狼", "银叉犬", "幽灵鸭", "巫帽鸡", "钥匙蛇", "暗门龟", "紫焰狐", "魔药熊", "黑玫瑰蝶", "暗月鹿", "石像鬼鹰", "古堡猫", "幽灵马", "伯爵蝠", "铜镜狮", "黑羽孔雀", "夜宴鲸", "暗夜虎", "血月魔龙", "永夜九尾狐", "南瓜王狮", "幻影独角兽", "午夜麒麟", "月食巨蝠", "音符雀", "沙锤鼠", "拍手海豹", "鼓槌兔", "哨声鸭", "铃鼓猫", "口琴犬", "铜锣蛙", "黑键熊猫", "小号鸡", "木琴鹿", "谱架羊", "钢琴企鹅", "颤音蜂", "贝斯鲨", "交响鲸", "短笛燕", "舞台蝶", "摇滚狼", "霓虹孔雀", "夜曲狐", "圆舞马", "竖琴天鹅", "指挥鸮", "安可巨龙", "歌剧金凤", "节拍麒麟", "音浪巨鲲", "天籁独角兽", "金唱片狮", "陨石鼠", "彗尾鸡", "月坑兔", "星尘鸭", "黑曜龟", "银沙猫", "天线犬", "光谱蛙", "星图鸮", "星斑鱼", "紫云蝠", "太空熊", "引力鲸", "星舰鹰", "星核狐", "卫星蜂", "远光鹿", "观测企鹅", "双子狼", "流星虎", "赤星鲨", "银河孔雀", "光年蝶", "星门蛇", "脉冲星龙", "星座麒麟", "黑洞巨鲲", "天琴九尾狐", "超新星凤", "星冕独角兽", "瓦檐雀", "丹砂兔", "铜钱龟", "金铃猫", "赤锦鱼", "宫灯鼠", "玉阶犬", "鼓楼熊", "飞瓦燕", "琉璃蛙", "云门羊", "红绸蝶", "镇殿虎", "天梯鹿", "金羽鹤", "祥云狮", "天兵鹰", "龙纹蛇", "九霄天马", "龙宫鲸", "执印狐", "玉玺熊猫", "金甲麒麟", "赤焰丹凤", "东方青龙", "西海白龙", "南天赤龙", "北冥玄龙", "紫金应龙", "万世帝龙", "蜜露猫", "油菜花松鼠", "蜜露鸭", "油菜花蟹", "蜜露羊", "油菜花鱼", "酿蜜鹅", "花粉熊", "酿蜜企鹅", "花粉燕", "酿蜜熊猫", "花粉甲虫", "蜂房角羊", "蜜蜡马", "蜂房狼", "蜜蜡鲸", "蜂房蝎", "蜜蜡海马", "采花巨熊", "金蕊玄龟", "采花翼狮", "金蕊黑狼", "采花飞马", "金蕊剑齿虎", "王浆灵鹿", "琥珀蜜苍龙", "王浆天狼", "琥珀蜜玄蛇", "王浆龙", "琥珀蜜天凤", "浮萍鸽", "清池松鼠", "浮萍犬", "清池虾", "浮萍鸭", "清池猫", "露荷燕", "水莲鹿", "露荷浣熊", "水莲狐", "露荷海豹", "水莲海豚", "莲蓬蝎", "雨巷鳐", "莲蓬角羊", "雨巷鲸", "莲蓬海象", "雨巷鹤", "荷灯灵狐", "碧波翼狮", "荷灯剑齿虎", "碧波黑狼", "荷灯火龙", "碧波灵蛇", "千瓣苍龙", "莲华圣鲸", "千瓣天狼", "莲华龙", "千瓣玄蛇", "莲华麒麟", "麦芽鸽", "干草松鼠", "麦芽鸭", "干草犬", "麦芽雀", "干草猫", "牧歌鸮", "风箱蛇", "牧歌牛", "风箱萤", "牧歌燕", "风箱鹿", "草垛孔雀", "田园鳄", "草垛鹰", "田园鳐", "草垛海马", "田园角羊", "磨坊火龙", "丰收凤尾蝶", "磨坊巨熊", "丰收仙鹤", "磨坊玄龟", "丰收翼狮", "逐风圣鲸", "麦浪天凤", "逐风灵鹿", "麦浪玄蛇", "逐风九尾狐", "麦浪天狼", "贝沙龟", "浅滩雀", "贝沙羊", "浅滩松鼠", "贝沙鸽", "浅滩刺猬", "守灯鹅", "橘礁企鹅", "守灯甲虫", "橘礁熊猫", "守灯狐", "橘礁蛇", "潮声章鱼", "岸灯乌贼", "潮声鲨", "岸灯虎", "潮声鲸", "岸灯角羊", "暗礁飞马", "潜潮火龙", "暗礁翼狮", "潜潮黑狼", "暗礁双角鹿", "潜潮巨蟹", "灯塔灵鹿", "远洋九尾狐", "灯塔玄蛇", "远洋苍龙", "灯塔帝狮", "远洋天凤", "枫糖蛙", "霜叶蜥", "枫糖松鼠", "霜叶龟", "枫糖鼠", "霜叶鱼", "板栗猴", "暖秋熊", "板栗蛇", "暖秋浣熊", "板栗鹅", "暖秋海豚", "枫影章鱼", "秋雨鹰", "枫影鲸", "秋雨蝎", "枫影角羊", "秋雨虎", "金秋仙鹤", "赤枫金翅雀", "金秋雷鹰", "赤枫白鲸", "金秋黑狼", "赤枫玄龟", "漫山帝狮", "丹枫苍龙", "漫山麒麟", "丹枫玄蛇", "漫山龙", "丹枫巨鲲", "碎玉鸡", "矿灯松鼠", "碎玉羊", "矿灯猫", "碎玉鸭", "矿灯蜥", "矿车企鹅", "青金鸮", "矿车燕", "青金甲虫", "矿车萤", "青金鹅", "孔雀石角羊", "玉脉蝎", "孔雀石狮", "玉脉海象", "孔雀石鳄", "玉脉鳐", "石英白鲸", "璀璨雪豹", "石英灵狐", "璀璨双角鹿", "石英黑狼", "璀璨蓝鲲", "帝翠玄蛇", "碧晶灵鹿", "帝翠巨鲲", "碧晶神鹰", "帝翠九尾狐", "碧晶天狼", "雪橇松鼠", "软雪鸭", "雪橇龟", "软雪鱼", "雪橇蜥", "软雪刺猬", "积雪海豹", "松枝蛇", "积雪燕", "松枝熊", "积雪海豚", "松枝猴", "冰糖水母", "冬青狮", "冰糖狼", "冬青鳐", "冰糖孔雀", "冬青蝎", "风雪雷鹰", "雪松金翅雀", "风雪黑狼", "雪松灵狐", "风雪灵蛇", "雪松双角鹿", "银冬龙", "初雪神鹰", "银冬灵鹿", "初雪天凤", "银冬圣鲸", "初雪独角兽", "糖人鸭", "花灯猫", "糖人龟", "花灯犬", "糖人鼠", "花灯虾", "灯谜鹿", "夜摊企鹅", "灯谜蝠", "夜摊燕", "灯谜鹅", "夜摊熊猫", "锦灯乌贼", "烟火章鱼", "锦灯虎", "烟火鳐", "锦灯蝎", "烟火海象", "游园飞马", "灯海双角鹿", "游园剑齿虎", "灯海翼狮", "游园灵蛇", "灯海凤尾蝶", "不夜天狼", "上元彩凤", "不夜独角兽", "上元天凤", "不夜苍龙", "上元九尾狐", "纸翼羊", "云梯鸽", "纸翼蜂", "云梯鼠", "纸翼雀", "云梯犬", "机翼鹿", "乘风鸮", "机翼甲虫", "乘风蝠", "机翼蛇", "乘风浣熊", "领航狼", "舷窗海象", "领航乌贼", "舷窗鹰", "领航章鱼", "舷窗角羊", "空勤剑齿虎", "引擎翼狮", "空勤金翅雀", "引擎双角鹿", "空勤仙鹤", "引擎白鲸", "长空苍龙", "天际天凤", "长空帝狮", "天际巨鲲", "长空彩凤", "天际九尾狐", "玄石刺猬", "红纹松鼠", "玄石兔", "红纹雀", "玄石鸭", "红纹虾", "影岩海豹", "曜石蝶", "影岩鹅", "曜石鹿", "影岩燕", "曜石浣熊", "墨玉狮", "黑晶鳐", "墨玉孔雀", "黑晶章鱼", "墨玉角羊", "黑晶鹰", "镇守黑狼", "炽心巨熊", "镇守玄龟", "炽心灵狐", "镇守蓝鲲", "炽心仙鹤", "暗曜玄蛇", "深渊天凤", "暗曜天狼", "深渊苍龙", "暗曜九尾狐", "深渊神鹰", "酸橙羊", "奶冻蜥", "酸橙鸭", "奶冻犬", "酸橙蛙", "奶冻雀", "柠香蝠", "盐汽水海豹", "柠香熊", "盐汽水甲虫", "柠香燕", "盐汽水熊猫", "绿柠鹤", "阳伞虎", "绿柠狮", "阳伞乌贼", "绿柠鳐", "阳伞鲸", "青柠雷鹰", "海滨巨熊", "青柠灵蛇", "海滨灵狐", "青柠黑狼", "海滨翼狮", "夏至麒麟", "金柠圣鲸", "夏至天凤", "金柠帝狮", "夏至巨鲲", "金柠龙", "滴答鼠", "水洼羊", "滴答蜂", "水洼兔", "滴答雀", "水洼刺猬", "屋檐燕", "细雨甲虫", "屋檐狐", "细雨海豚", "屋檐蛇", "细雨萤", "雨幕狼", "水巷乌贼", "雨幕孔雀", "水巷鹤", "雨幕章鱼", "水巷鹰", "玻璃火龙", "过云巨蟹", "玻璃双角鹿", "过云白鲸", "玻璃巨熊", "过云金翅雀", "暴雨天狼", "雨霁神鹰", "暴雨帝狮", "雨霁圣鲸", "暴雨九尾狐", "雨霁龙", "沙砾兔", "骨哨鸽", "沙砾鱼", "骨哨猫", "沙砾鸭", "骨哨虾", "盾牌狐", "赤土猴", "盾牌海豹", "赤土鹅", "盾牌蛇", "赤土牛", "斗士狮", "战旗海马", "斗士角羊", "战旗鲨", "斗士马", "战旗鳄", "剑舞飞马", "烈阵黑狼", "剑舞仙鹤", "烈阵灵狐", "剑舞白鲸", "烈阵巨熊", "不败神鹰", "冠军天凤", "不败独角兽", "冠军麒麟", "不败玄蛇", "冠军天狼", "花苞鼠", "兰叶蛙", "花苞蜂", "兰叶刺猬", "花苞雀", "兰叶松鼠", "翠兰海豚", "幽香熊猫", "翠兰甲虫", "幽香鸮", "翠兰鹅", "幽香蝶", "兰心章鱼", "羽衣鹰", "兰心孔雀", "羽衣虎", "兰心角羊", "羽衣蝎", "紫兰灵蛇", "绮梦白鲸", "紫兰飞马", "绮梦玄龟", "紫兰黑狼", "绮梦巨熊", "幻蝶独角兽", "蝶后九尾狐", "幻蝶神鹰", "蝶后帝狮", "幻蝶彩凤", "蝶后天凤", "碎冰兔", "冻虾蜂", "碎冰松鼠", "冻虾虾", "碎冰刺猬", "冻虾雀", "冰港鹅", "极昼燕", "冰港企鹅", "极昼甲虫", "冰港蝶", "极昼熊猫", "冰锚鲨", "远洋冰鲸", "冰锚乌贼", "远洋冰蝎", "冰锚角羊", "远洋冰鹰", "雪雾白鲸", "裂冰凤尾蝶", "雪雾仙鹤", "裂冰玄龟", "雪雾雷鹰", "裂冰火龙", "极海天凤", "冰脉九尾狐", "极海玄蛇", "冰脉神鹰", "极海巨鲲", "冰脉天狼", "煤球羊", "道钉鱼", "煤球蜥", "道钉兔", "煤球蛙", "道钉猫", "枕木海豚", "车厢萤", "枕木狐", "车厢牛", "枕木甲虫", "车厢蝶", "铁道孔雀", "站台狼", "铁道鳄", "站台海马", "铁道鹰", "站台鹤", "快车灵狐", "汽轮仙鹤", "快车凤尾蝶", "汽轮蓝鲲", "快车翼狮", "汽轮雷鹰", "飞驰独角兽", "永燃玄蛇", "飞驰龙", "永燃麒麟", "飞驰圣鲸", "永燃天狼", "苔船鸽", "船钩鸭", "苔船犬", "船钩松鼠", "苔船兔", "船钩刺猬", "雾灯熊猫", "旧帆蝠", "雾灯燕", "旧帆萤", "雾灯蝶", "旧帆蛇", "水鬼海象", "磷火水母", "水鬼鲸", "磷火章鱼", "水鬼蝎", "磷火鹤", "魂灯火龙", "夜航凤尾蝶", "魂灯雷鹰", "夜航飞马", "魂灯玄龟", "夜航灵狐", "迷雾船天凤", "幽港彩凤", "迷雾船玄蛇", "幽港圣鲸", "迷雾船龙", "幽港天狼", "砚台虾", "纸墨鼠", "砚台犬", "纸墨蛙", "砚台兔", "纸墨鸭", "书香熊猫", "行草燕", "书香甲虫", "行草熊", "书香蝶", "行草牛", "竹简马", "松墨孔雀", "竹简鳄", "松墨海象", "竹简鹤", "松墨鹰", "山水巨蟹", "画卷仙鹤", "山水灵蛇", "画卷灵狐", "山水双角鹿", "画卷巨熊", "神笔九尾狐", "墨魂帝狮", "神笔灵鹿", "墨魂神鹰", "神笔天凤", "墨魂玄蛇", "彩泡羊", "雨滴糖鸽", "彩泡蟹", "雨滴糖雀", "彩泡鼠", "雨滴糖蜂", "蓝虹熊猫", "光带熊", "蓝虹萤", "光带鹅", "蓝虹海豚", "光带甲虫", "虹彩孔雀", "晴雨狮", "虹彩角羊", "晴雨虎", "虹彩海象", "晴雨鳄", "双虹仙鹤", "霓彩双角鹿", "双虹灵狐", "霓彩黑狼", "双虹剑齿虎", "霓彩白鲸", "幻虹苍龙", "七色巨鲲", "幻虹九尾狐", "七色天狼", "幻虹灵鹿", "七色神鹰", "砂砾蜂", "晚钟猫", "砂砾鸭", "晚钟雀", "砂砾鼠", "晚钟鱼", "晨钟熊", "晷影海豚", "晨钟燕", "晷影萤", "晨钟蝠", "晷影猴", "余晖狮", "暮刻鳐", "余晖角羊", "暮刻鹰", "余晖马", "暮刻鳄", "星钟翼狮", "时砂黑狼", "星钟剑齿虎", "时砂灵蛇", "星钟金翅雀", "时砂巨蟹", "倒流龙", "永恒钟圣鲸", "倒流九尾狐", "永恒钟帝狮", "倒流苍龙", "永恒钟天凤", "花圃虾", "花茶犬", "花圃鸽", "花茶羊", "花圃鼠", "花茶鸭", "玫瑰糖甲虫", "荆棘狐", "玫瑰糖鹿", "荆棘燕", "玫瑰糖熊", "荆棘萤", "蔷薇角羊", "绒花蝎", "蔷薇海象", "绒花虎", "蔷薇鹰", "绒花水母", "骑士火龙", "赤蔷薇灵蛇", "骑士飞马", "赤蔷薇剑齿虎", "骑士翼狮", "赤蔷薇玄龟", "王庭苍龙", "花神玄蛇", "王庭天凤", "花神神鹰", "王庭独角兽", "花神帝狮", "焦炭鸽", "铁屑蟹", "焦炭鸭", "铁屑龟", "焦炭犬", "铁屑刺猬", "炉灰蝠", "熔金鹿", "炉灰浣熊", "熔金鸮", "炉灰鹅", "熔金企鹅", "淬火章鱼", "铁匠狼", "淬火乌贼", "铁匠孔雀", "淬火角羊", "铁匠鹤", "锤火黑狼", "炽金白鲸", "锤火飞马", "炽金雪豹", "锤火灵狐", "炽金巨蟹", "铸魂彩凤", "神铸天狼", "铸魂天凤", "神铸独角兽", "铸魂灵鹿", "神铸九尾狐", "棋子蛙", "小兵羊", "棋子虾", "小兵犬", "棋子刺猬", "小兵猫", "棋盘猴", "黑格海豹", "棋盘鹅", "黑格熊猫", "棋盘浣熊", "黑格燕", "白格蝎", "棋士鹰", "白格鳐", "棋士乌贼", "白格马", "棋士狼", "城堡灵蛇", "禁卫黑狼", "城堡凤尾蝶", "禁卫仙鹤", "城堡巨蟹", "禁卫玄龟", "棋王彩凤", "将星玄蛇", "棋王圣鲸", "将星灵鹿", "棋王苍龙", "将星独角兽", "星芽鸽", "育苗虾", "星芽鸡", "育苗蟹", "星芽蜂", "育苗刺猬", "温室熊猫", "星麦浣熊", "温室萤", "星麦牛", "温室鹅", "星麦海豚", "月壤章鱼", "培育鳐", "月壤虎", "培育蝎", "月壤狮", "培育鹤", "天田雪豹", "银穗巨熊", "天田巨蟹", "银穗双角鹿", "天田雷鹰", "银穗白鲸", "星稻九尾狐", "万物帝狮", "星稻神鹰", "万物彩凤", "星稻麒麟", "万物巨鲲", "井水猫", "月露兔", "井水鸽", "月露蜥", "井水鸡", "月露松鼠", "清冽蝶", "溪涧熊猫", "清冽海豚", "溪涧猴", "清冽鹿", "溪涧海豹", "圣泉海马", "泉眼马", "圣泉虎", "泉眼乌贼", "圣泉鳐", "泉眼孔雀", "月桂泉飞马", "清辉蓝鲲", "月桂泉灵狐", "清辉玄龟", "月桂泉巨熊", "清辉巨蟹", "祈愿天凤", "净月麒麟", "祈愿玄蛇", "净月圣鲸", "祈愿巨鲲", "净月天狼", "霓灯羊", "街角鸽", "霓灯犬", "街角鱼", "霓灯虾", "街角蟹", "电光鹿", "夜行者蝶", "电光蛇", "夜行者浣熊", "电光鸮", "夜行者海豚", "赛道鹤", "光轨章鱼", "赛道虎", "光轨海象", "赛道水母", "光轨蝎", "超频雷鹰", "闪速剑齿虎", "超频凤尾蝶", "闪速白鲸", "超频灵蛇", "闪速巨熊", "光子苍龙", "量子神鹰", "光子龙", "量子圣鲸", "光子帝狮", "量子九尾狐", "赤砂鸭", "火尘蜂", "赤砂松鼠", "火尘蟹", "赤砂犬", "火尘鼠", "赤土星熊猫", "陨铁牛", "赤土星浣熊", "陨铁海豚", "赤土星熊", "陨铁企鹅", "赤星孔雀", "红月虎", "赤星鹰", "红月章鱼", "赤星海象", "红月鳄", "环带巨蟹", "引力波灵狐", "环带火龙", "引力波雷鹰", "环带飞马", "引力波双角鹿", "日珥灵鹿", "赤环彩凤", "日珥九尾狐", "赤环独角兽", "日珥苍龙", "赤环天狼", "裂片蟹", "影子松鼠", "裂片鱼", "影子鼠", "裂片虾", "影子猫", "暗物质浣熊", "虚空蝠", "暗物质牛", "虚空熊", "暗物质蝶", "虚空甲虫", "星隙鳄", "异界马", "星隙海马", "异界角羊", "星隙海象", "异界章鱼", "次元灵蛇", "蚀光仙鹤", "次元飞马", "蚀光玄龟", "次元白鲸", "蚀光蓝鲲", "湮灭苍龙", "裂界玄蛇", "湮灭圣鲸", "裂界巨鲲", "湮灭龙", "裂界独角兽", "方舟龟", "种源蟹", "方舟猫", "种源羊", "方舟鸭", "种源鸽", "新芽萤", "初光蝠", "新芽燕", "初光鹅", "新芽蛇", "初光熊猫", "源石鹰", "晨星狼", "源石马", "晨星狮", "源石虎", "晨星鲨", "起源金翅雀", "启航灵蛇", "起源翼狮", "启航凤尾蝶", "起源玄龟", "启航仙鹤", "太初苍龙", "创世麒麟", "太初龙", "创世圣鲸", "太初天凤", "创世灵鹿", "冠羽松鼠", "璨星龟", "冠羽鼠", "璨星雀", "冠羽蜂", "璨星鱼", "金冠鹅", "辰光海豹", "金冠狐", "辰光蛇", "金冠鹿", "辰光鸮", "天辉狮", "繁星鲸", "天辉乌贼", "繁星海马", "天辉章鱼", "繁星蝎", "万象巨熊", "天命仙鹤", "万象凤尾蝶", "天命白鲸", "万象雷鹰", "天命翼狮", "永恒星神鹰", "至高独角兽", "永恒星麒麟", "至高九尾狐", "永恒星圣凤", "至高星龙"]);
const tones=[[2519925, 9895906, 13402874, 16118170, 4231658], [14190130, 5424818, 16756059, 11290698, 16240226], [10051906, 16292164, 3590587, 11894882, 5857408], [2651226, 4964220, 12310610, 16765040, 5347476], [16746922, 7725276, 11766520, 16764024, 16414551], [1541565, 14978629, 3197357, 16762449, 5662615], [11040493, 6767764, 16418905, 11882374, 6849233], [6646271, 16674476, 7201502, 16492360, 11433963], [4218042, 10462975, 11301325, 4704230, 16438905], [14239801, 16234560, 16771196, 2209184, 11618148], [9519130, 16762165, 16777200, 12386101, 10886735], [1137013, 7267514, 16762605, 7259620, 1615469], [3311175, 13233517, 16773557, 8056173, 7054910], [3748723, 16279908, 16776647, 16303204, 4882598], [9775668, 16741167, 16772456, 16773935, 10891147], [545637, 2153369, 14745517, 2140891, 894555], [5728680, 13428735, 16770408, 10656255, 5742760], [6562375, 15089972, 16767853, 15118132, 9124006], [3167372, 6402047, 16774077, 7627263, 3778206], [2494009, 6575495, 16749150, 10511270, 2701478], [14129168, 16772664, 10223531, 9830200, 14094352], [3619190, 9471724, 8257515, 13600492, 5082534], [6433831, 15041592, 8908799, 14411064, 10895998], [6500756, 14455013, 14876528, 15042998, 3623846], [1459300, 8056806, 16777215, 8040687, 2401922], [6239273, 16354118, 10877695, 16382278, 10897525], [2827868, 8972985, 16302079, 8970218, 4488870], [2574428, 15921115, 14171961, 12841617, 4630153], [6904263, 16424916, 16777092, 16423318, 5870791], [3548756, 10912492, 16768121, 15172332, 4942246], [8002894, 16472195, 16773780, 16487000, 9119654], [8791852, 16756506, 16773518, 12779290, 10891399], [3483974, 15987711, 16762456, 14195199, 6386854], [2315848, 11987804, 16770690, 6220636, 4433480], [4800663, 10673151, 16774564, 10066431, 4619942], [2631016, 16733899, 4456447, 16733795, 3899302], [9710407, 16349021, 16773030, 16373597, 10891424], [2363454, 8671474, 2424794, 15225074, 2836902], [2719136, 16180142, 7471078, 13891220, 2795126], [7744662, 16766537, 16776409, 12123977, 3289510]],accents=[14221177, 8191978, 7404543, 16773548, 16777200, 16762448, 16754758, 16772722, 16773550, 6488051, 16777200, 16762605, 16773557, 16776647, 16772456, 14745517, 16770408, 16767853, 16774077, 16749150, 10223531, 8257515, 8908799, 14876528, 16777215, 10877695, 16302079, 14171961, 16777092, 16768121, 16773780, 16773518, 16762456, 16770690, 16774564, 4456447, 16773030, 2424794, 7471078, 16776409];
hue.push(...[9830369, 16770439, 16766627, 13369220, 16765663, 8646399, 13146111, 9500415, 11719935, 16773800, 16762165, 7267514, 13233517, 16279908, 16741167, 2153369, 13428735, 15089972, 6402047, 6575495, 16772664, 9471724, 15041592, 14455013, 8056806, 16354118, 8972985, 15921115, 16424916, 10912492, 16472195, 16756506, 15987711, 11987804, 10673151, 16733899, 16349021, 8671474, 16180142, 16766537]);
while(bases.length<=world.length)bases.push(bases.length<=20?bases.at(-1)*2+1:Math.ceil(bases.at(-1)*1.25));
const kinds=Array.from({length:species.length},(_,id)=>{let w=Math.floor(id/30),s=id%30,r=Math.floor(s/6),name=species[id],pay=bases[w]+Math.floor((bases[w+1]-bases[w]-1)*([0,.16,.36,.61,.91][r]+.018*(s%6))+.00001);return {id,w,s,r,name,pay}});
const charms=[
 {name:'原色',factor:100,weight:9810,ink:'#294760',tone:0xffffff,shine:0xffffff},
 {name:'银色',factor:150,weight:100,ink:'#465d7d',tone:0xb9cde9,shine:0xf5fcff},
 {name:'金色',factor:175,weight:50,ink:'#9e5900',tone:0xffaf14,shine:0xffec70},
 {name:'火焰',factor:185,weight:25,ink:'#bf320b',tone:0xff4919,shine:0xffce46},
 {name:'陨石',factor:195,weight:10,ink:'#7130b0',tone:0x7334ba,shine:0xff86cf},
 {name:'冰霜',factor:200,weight:5,ink:'#006988',tone:0x40d6ff,shine:0xb8ffff}
];
function enchantRoll(id){
 let n=Math.floor(Math.random()*10000);
 for(let i=1;i<charms.length;i++){
  if(n<charms[i].weight)return id+i*species.length;
  n-=charms[i].weight
 }
 return id
}
const roundCoins=n=>Math.round(n*100)/100;
const variants=kinds.slice();
for(let j=0;j<charms.length;j++)for(const base of variants){
 const id=j*species.length+base.id,magic=charms[j];
 kinds[id]={...base,id,base:base.id,enchant:j,magic,pay:base.pay*magic.factor/100}
}
const byIncome=kinds.map(v=>v.id).sort((a,b)=>kinds[b].pay-kinds[a].pay||b-a);
const charmLabel=v=>v.enchant?v.magic.name+' ×'+v.magic.factor/100:'原色';
const priceOf=(v,n=1)=>roundCoins(v.pay*5*n);

const fresh=()=>({frontier:50,pace:5,money:0,power:0,rate:1,pets:Array(kinds.length).fill(0),yard:[],capacity:10,limit:10,auto:true,sound:true});
function extendPetSlots(){
 migrateFrontier();
 if(g.pace!==5){g.power*=5;g.pace=5}
 while(g.pets.length<kinds.length)g.pets.push(0);
 g.seen??=[];while(g.seen.length<species.length)g.seen.push(false)
}
function dumbbellLevel(){return g.liftLevel??Math.max(1,1+Math.floor(Math.log2(Math.max(1,g.rate))))}
function nextRate(){
 const level=dumbbellLevel();
 return g.rate*2+Math.max(1,Math.round(g.rate*(.04+.02*((level-1)%3))))
}
const liftNames=['青铜','海风','樱桃','翠玉','紫晶','炽焰','极冰','日耀','星河','龙皇'];
function weightName(n){return liftNames[(n-1)%liftNames.length]+' Lv.'+n}

function sortYard(){g.yard=[];for(const i of byIncome){if(g.yard.length>=g.limit)break;for(let j=0;j<g.pets[i]&&g.yard.length<g.limit;j++)g.yard.push(i)}}
function roll(w,band=0){let n=Math.random()*100,r=0,chances=odds[band];while(r<4&&n>=chances[r])n-=chances[r++];return w*30+r*6+Math.floor(Math.random()*6)}
const priorMarks=[0,10,25,45,75,120];
while(priorMarks.length<60){
 let n=priorMarks.length,d=priorMarks[n-1]-priorMarks[n-2];
 priorMarks.push(priorMarks.at(-1)+Math.ceil(d*(n<30?1.41:1.17)/5)*5)
}
const marks=[0,40,100,200,350,575,900,1350,2000,3000];
while(marks.length<world.length*3){
 let n=marks.length,d=marks[n-1]-marks[n-2];
 marks.push(marks.at(-1)+Math.ceil(d*(n<30?1.38:n<60?1.17:1.045)/5)*5)
}
const previousMarks=marks.slice();for(let i=0;i<marks.length;i++)marks[i]*=5;
function migrateFrontier(){
 if(g.frontier===50)return;
 const idx=priorMarks.filter(n=>g.power>=n).length-1;
 if(idx>=0){
  const span=(priorMarks[idx+1]??priorMarks[idx]*1.6)-priorMarks[idx];
  const fraction=Math.min(1,Math.max(0,(g.power-priorMarks[idx])/span));
  g.power=Math.max(g.power,previousMarks[idx]+Math.floor(fraction*(previousMarks[idx+1]-previousMarks[idx])))
 }
 if(g.pets.length===3600){
  const convert=id=>Math.floor(id/600)*species.length+id%600;
  let stack=Array(kinds.length).fill(0);
  g.pets.forEach((count,id)=>stack[convert(id)]=count);
  g.pets=stack;g.yard=g.yard.map(convert)
 }
 g.frontier=50
}
const floors=world.map((w,i)=>marks.slice(i*3,i*3+3));need.push(...floors.map(x=>x[0]));
function trajectory(power){
 const index=marks.filter(m=>power>=m).length-1,base=marks[index],span=(marks[index+1]??(base*1.6))-base;
 const frac=Math.min(.9999,(power-base)/span);
 const peak=10+5*index+1.05+3.94*frac,travel=peak-2.4;
 const launchSpeed=12+34*(1-Math.exp(-Math.max(0,travel-8.65)/56))+Math.log1p(power/2000)+.135*Math.max(0,travel-132);
 const duration=2*travel/launchSpeed;
 return {peak,duration,index,at(t){let k=Math.max(0,1-t/duration);return peak-travel*k*k},speed(t){return launchSpeed*Math.max(0,1-t/duration)}}
}
function tier(w,power){return Number(power>=floors[w][1])+Number(power>=floors[w][2])}
function receive(id){let before=g.yard.filter(x=>x===id).length;g.pets[id]++;if(g.auto)sortYard();else if(g.yard.length<g.limit)g.yard.push(id);return g.yard.filter(x=>x===id).length>before}
function limitTo(n){g.limit=Math.max(0,Math.min(g.capacity,n));if(g.auto)sortYard();else g.yard.length=Math.min(g.yard.length,g.limit)}
function expandCost(){return [250,1500,8500,45000,220000,1000000,5000000,25000000][(g.capacity-10)/5]}
function expand(){if(g.capacity>=50||g.money<expandCost())return false;g.money-=expandCost();let full=g.limit===g.capacity;g.capacity+=5;if(full)limitTo(g.capacity);return true}
let g=fresh(),storage=true;try{g=JSON.parse(localStorage.getItem(key)||localStorage.getItem('petYard.guest.v4')||localStorage.getItem('petYard.guest.v3')||localStorage.getItem('petYard.guest.v2')||localStorage.getItem('starFlight.guest')||localStorage.getItem('starEgg3D_fp1')||localStorage.getItem('starEgg3D_v1'))||g}catch{storage=false}
if(g.pets.length===6){let old=g.pets;g={...fresh(),money:g.money,power:g.power,rate:g.rate,sound:g.sound};old.forEach((n,i)=>g.pets[i*30+i]=n);sortYard()}
extendPetSlots();
let user=null,browsingOnly=false,pending=Promise.resolve(),busy=false;
const bytes=s=>Uint8Array.from(atob(s),x=>x.charCodeAt(0)),str=b=>btoa(String.fromCharCode(...new Uint8Array(b))),randomBytes=n=>crypto.getRandomValues(new Uint8Array(n)),encoder=new TextEncoder();
async function derive(pass,salt){
 const secret=await crypto.subtle.importKey('raw',encoder.encode(pass),'PBKDF2',false,['deriveKey']);
 return crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:bytes(salt),iterations:600000},secret,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])
}
async function pack(u,json){
 const iv=randomBytes(12),data=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:encoder.encode(u.slot)},u.secret,encoder.encode(json));
 return JSON.stringify({salt:u.salt,iv:str(iv),data:str(data)})
}
async function openSlot(name,password,create,data){
 const legacy='starFlight.user.'+name.normalize('NFKC').toLowerCase(),previousSlot='petYard.v2.'+legacy,v3='petYard.v3.'+legacy,v4='petYard.v4.'+legacy,slot='petYard.v5.'+legacy;
 const current=localStorage.getItem(slot),prior=localStorage.getItem(previousSlot),third=localStorage.getItem(v3),fourth=localStorage.getItem(v4),old=current||fourth||third||prior||localStorage.getItem(legacy);
 if(create&&old)throw Error('这个名字已经注册，请登录或换个名字');
 if(!create&&!old)throw Error('找不到这个本机账号，请检查名字');
 const record=old&&JSON.parse(old),salt=record?.salt||str(randomBytes(16)),secret=await derive(password,salt),u={name,slot,salt,secret};
 if(create){
 const value=await pack(u,JSON.stringify(data));
 if(localStorage.getItem(slot))throw Error('这个名字已注册');
 localStorage.setItem(slot,value)
 }else{
 try{data=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes(record.iv),additionalData:encoder.encode(current?slot:fourth?v4:third?v3:prior?previousSlot:legacy)},secret,bytes(record.data))))}
 catch{throw Error('密码不对或存档已损坏')}
 }
 u.saved=create?localStorage.getItem(slot):current;return [u,data]
}
function save(){
 if(browsingOnly)return;
 g.route=targetWorld;const json=JSON.stringify(g),u=user;
 if(!u){try{localStorage.setItem(key,json);storage=true}catch{storage=false}return}
 pending=pending.then(async()=>{const sealed=await pack(u,json);if(localStorage.getItem(u.slot)!==u.saved)throw Error('stale');localStorage.setItem(u.slot,sealed);u.saved=sealed;storage=true}).catch(err=>{storage=false;toast(err.message==='stale'?'另一页已保存此账号，请刷新后重新登录':'保存失败，请检查浏览器存储空间')})
}
function enter(u,data){browsingOnly=false;
 targetWorld=null;user=u;g=data;extendPetSlots();targetWorld=g.route??null;training=moving=false;dest=null;progress=elapsed=0;resetFeet();resetLook();lineup='-';keys.clear();$('portal').close();$('portal').innerHTML='';document.body.classList.remove('login');ui();homeCam()
}
function portal(start=false,create=false){
 if(f||busy)return;
 keys.clear();dest=null;drag=null;
 const d=$('portal');document.body.classList.add('login');
 d.innerHTML='<div class="stamp">✦　50 个世界　/　1,500 种宠物</div><h1>星蛋之家</h1><h3>逐星飞行</h3>';
 if(user){
 d.innerHTML+='<p>当前账号　<b id="who"></b></p><button id="resume" class="sun">继续冒险</button><button id="exitUser">保存并退出账号</button>';
 $('who').textContent=user.name;$('resume').onclick=()=>d.close();
 $('exitUser').onclick=async()=>{save();busy=true;await pending;busy=false;if(!storage){$('exitUser').textContent='保存失败，点此重试';return}targetWorld=null;user=null;g=JSON.parse(localStorage.getItem(key))||fresh();extendPetSlots();targetWorld=g.route??null;lineup='-';training=moving=false;resetFeet();resetLook();ui();homeCam();renderer.render(scene,cam);portal(true)};
 }else{
 d.innerHTML+='<form id="sign"><div id="switcher"><button type="button" id="signIn">登录</button><button type="button" id="signUp">注册</button></div><input required id="nickname" placeholder="玩家名字" aria-label="玩家名字" maxlength="20" autocomplete="username"><input required id="secret" type="password" aria-label="密码" autocomplete="'+(create?'new-password':'current-password')+'" placeholder="密码（至少 6 位）" minlength="6" maxlength="128">'+(create?'<label>新账号从零开始，游客进度单独保留</label>':'')+'<div id="errors" role="alert"></div><button class="sun" id="submitUser">'+(create?'注册并开始':'登录并开始')+'</button></form><button id="guest">游客继续　·　'+world[level()]+'</button>';
 $(create?'signUp':'signIn').className='chosen';
 $('signUp').onclick=()=>portal(start,true);$('signIn').onclick=()=>portal(start,false);
 $('guest').onclick=()=>{if(!busy)d.close()};
 $('sign').onsubmit=async e=>{
 e.preventDefault();if(busy)return;
 const name=$('nickname').value.trim(),pass=$('secret').value;
 if(!name){$('errors').textContent='请填写玩家名字';return}
 busy=true;$('submitUser').disabled=true;$('errors').textContent='正在读取本机存档…';
 try{const [u,data]=await openSlot(name,pass,create,fresh());enter(u,data)}
 catch(err){$('errors').textContent=err.name==='Error'?err.message:'无法访问本机存档，请检查浏览器存储';$('submitUser').disabled=false}
 finally{busy=false}
 }
 }
 d.insertAdjacentHTML('beforeend','<button id="visitGallery">✦　逛逛星蛋收藏馆</button>');
 $('visitGallery').onclick=()=>showMuseum();
 d.insertAdjacentHTML('beforeend','<footer>仅存于当前浏览器 · 清除网站数据会丢失存档<br>请使用游戏专用密码，忘记后无法找回</footer>');
 d.oncancel=e=>{if(busy)e.preventDefault()};d.onclose=()=>{browsingOnly=false;document.body.classList.remove('login');d.innerHTML=''};
 if(!d.open)d.showModal()
}

let ctx;function note(f,d=.15,delay=0){if(!g.sound||!ctx)return;let a=ctx.createOscillator(),v=ctx.createGain(),t=ctx.currentTime+delay;a.type='sine';a.frequency.value=f;v.gain.setValueAtTime(.1,t);v.gain.exponentialRampToValueAtTime(.0001,t+d);a.connect(v).connect(effectsBus);a.start(t);a.stop(t+d)}
// 云上漫步 · 16 bars, 96 bpm. The tails of the last chord wrap into the first.
function compose(ctx){
 const rate=24000,beat=.625,length=rate*beat*64,theme=ctx.createBuffer(2,length,rate);
 const left=theme.getChannelData(0),right=theme.getChannelData(1),tau=Math.PI*2,cache=new Map();
 function voice(key,midi,duration){
  const tag=[key,midi,duration].join('/');
  if(cache.has(tag))return cache.get(tag);
  const n=Math.floor(rate*duration),sample=new Float32Array(n),omega=tau*440*2**((midi-69)/12);
  let seed=2317,last=0;
  for(let j=0;j<n;j++){
   const t=j/rate,x=t*omega,q=t/duration;
   let a=0;
   if(key==='bell')a=(Math.sin(x)+.22*Math.sin(x*2.003)*Math.exp(-6*t)+.13*Math.sin(x*3.007)*Math.exp(-10*t))*Math.exp(-3*q);
   if(key==='pluck')a=(Math.sin(x)+.24*Math.sin(2*x)+.09*Math.sin(3*x))*Math.exp(-6*q);
   if(key==='bass')a=(Math.sin(x)+.18*Math.sin(2*x))*Math.exp(-2*q);
   if(key==='pad')a=(Math.sin(x*.998)+Math.sin(x*1.002))*.5*Math.sin(Math.PI*q)**2;
   if(key==='kick')a=Math.sin(tau*(53*t+2.6*(1-Math.exp(-37*t))))*Math.exp(-16*t);
   if(key==='brush'){seed=seed*16807%2147483647;const noise=seed/2147483647-.5;a=(noise-last)*Math.exp(-6*q);last=noise}
   sample[j]=a*Math.min(1,t*(key==='pad'?10:210),(1-q)*7)
  }
  cache.set(tag,sample);return sample
 }
 function play(key,midi,at,dur,amp,pan=0){
  const v=voice(key,midi,dur),start=Math.round(at*beat*rate),l=amp*(1-pan),r=amp*(1+pan);
  for(let j=0;j<v.length;j++){let i=(start+j)%length;left[i]+=v[j]*l;right[i]+=v[j]*r}
 }
 const chords=[
 [38,57,61,64,66],[33,57,59,61,64],[35,54,57,62,66],[31,55,59,62,69],
 [40,55,59,62,66],[33,55,57,61,64],[38,54,57,61,64],[33,52,57,59,64],
 [35,54,57,62,66],[30,54,57,61,64],[31,55,59,62,66],[38,54,57,62,64],
 [40,55,59,62,66],[33,55,59,61,64],[31,55,59,62,69],[33,55,57,61,64]];
 const lead=[
 [78,0,81,0,76,0,74,76],[73,0,0,71,69],[71,74,78,0,81,0,78],[76,0,74,0,71],
 [67,71,74,0,76,0,78,76],[73,0,69,0,71,73,76],[74,0,0,0,69,0,66],[0,0,0,0,69,71,73],
 [74,0,78,81,83,0,81],[78,0,76,0,73,0,69],[71,74,0,78,79,0,78,74],[76,0,74,0,69],
 [71,0,74,76,78,0,76],[73,0,76,0,81,0,79],[78,0,74,0,71,0,69,71],[73,0,0,76,0,0,0,0]];
 chords.forEach(([root,...chord],bar)=>{
  const t=bar*4;
  chord.forEach((n,j)=>play('pad',n,t-.25+64,2.95,.038,j%2?.36:-.36));
  play('bass',root,t,1.48,.122);play('bass',root+(bar%2?7:12),t+2.5,.83,.08);
  [0,2,1,3,2,1,3,2].forEach((v,j)=>play('pluck',chord[v]+(j===5?12:0),t+j*.5,.59,j%2?.046:.057,j%2?.39:-.4));
  lead[bar].forEach((n,j)=>{if(!n)return;
   play('bell',n,t+j*.5,1.34,.119,-.08);play('bell',n,t+j*.5+.75,1.34,.028,.54)
  });
  if(bar>1&&bar<15){
   for(let j of [0,2.5])play('kick',0,t+j,.32,.082);
   for(let j of [1,3])play('brush',0,t+j,.21,.052,-.15);
   for(let j of [.5,1.5,2.5,3.5])play('brush',0,t+j,.09,.026,.29)
  }
 });
 return theme
}
const defaults={sensitivity:160,music:38,effects:70};
let effectsBus,musicBus,song;
function preferences(){
 g.prefs??={...defaults,effects:g.sound===false?0:defaults.effects,music:g.sound===false?0:defaults.music};
 return g.prefs
}
function mix(){
 if(!ctx)return;
 const p=preferences(),active=!document.hidden&&!$('portal').open;
 effectsBus.gain.setTargetAtTime(active?p.effects/100:0,ctx.currentTime,.018);
 musicBus.gain.setTargetAtTime(active?p.music/100:0,ctx.currentTime,.035);
 if(active&&p.music>0&&!song){
  song=ctx.createBufferSource();song.buffer=compose(ctx);song.loop=true;song.connect(musicBus);song.start()
 }
}
function unlock(){
 if(!window.AudioContext)return;
 if(!ctx){
  ctx=new AudioContext();
  musicBus=ctx.createGain();effectsBus=ctx.createGain();
  for(let b of [musicBus,effectsBus]){b.gain.value=0;b.connect(ctx.destination)}
  mix()
 }
 if(ctx.state==='suspended'||ctx.state==='interrupted')ctx.resume().catch(()=>{})
}
document.addEventListener('visibilitychange',mix);
addEventListener('pageshow',mix);
addEventListener('pagehide',()=>{if(ctx)ctx.suspend().catch(()=>{})});
new MutationObserver(mix).observe($('portal'),{attributes:true,attributeFilter:['open']});

document.addEventListener('pointerdown',unlock);document.addEventListener('keydown',unlock);let timer;function toast(t){clearTimeout(timer);$('toast').textContent=t;$('toast').hidden=false;timer=setTimeout(()=>$('toast').hidden=true,1850)}
const renderer=new T.WebGLRenderer({antialias:true,alpha:true});renderer.setPixelRatio(1);document.body.prepend(renderer.domElement);
const scene=new T.Scene(),cam=new T.PerspectiveCamera(39,1,.1,180),V=T.Vector3;
scene.add(new T.HemisphereLight(0xfffbff,0xacaacc,1.58));let sun=new T.DirectionalLight(0xffe5bd,2.1);sun.position.set(-7,14,5);scene.add(sun);
const rim=new T.DirectionalLight(0xfff8fc,1.05);rim.position.set(3,6,-11);scene.add(rim);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;sun.castShadow=true;
Object.assign(sun.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:1,far:38});sun.shadow.camera.updateProjectionMatrix();sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.016;sun.shadow.bias=-.00022;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
scene.fog=new T.FogExp2(0xc7edff,.012);
const materials=new Map(),shapes=new Map();
function group(p,x=0,y=0,z=0){let o=new T.Group();p.add(o);o.position.set(x,y,z);return o}
function mesh(p,k,fn,c,x,y,z,w,h,d){if(!shapes.has(k))shapes.set(k,fn());if(!materials.has(c))materials.set(c,new T.MeshStandardMaterial({color:c,roughness:c===0xffbd2a?.28:c===0x211d3a?.18:.65,metalness:c===0xffbd2a?.22:0}));let o=new T.Mesh(shapes.get(k),materials.get(c));p.add(o);o.position.set(x,y,z);o.scale.set(w,h,d);return o}
const ball=(p,c,x,y,z,w,h=w,d=w)=>mesh(p,w>.55?'smooth':'b',()=>new T.SphereGeometry(1,w>.55?40:24,w>.55?26:16),c,x,y,z,w,h,d),
box=(p,c,x,y,z,w,h,d)=>mesh(p,'c',()=>new T.BoxGeometry(),c,x,y,z,w,h,d),
cyl=(p,c,x,y,z,r,h,n=48,ratio=1)=>mesh(p,'d'+n+'_'+ratio,()=>new T.CylinderGeometry(ratio,1,1,n),c,x,y,z,r,h,r),
ring=(p,c,x,y,z,r,t)=>{let o=mesh(p,'r'+r+'_'+t,()=>new T.TorusGeometry(r,t,8,64),c,x,y,z,1,1,1);o.rotation.x=Math.PI/2;return o};
const ink=0x24304a,ivory=0xfff7da,gold=0xffbd2a,wood=0xb4603b,mint=0x2cd8ad;
function shade(p,x,y,z,r){let o=ball(p,0x21593c,x,y,z,r,.012,r*.69);o.material.transparent=true;o.material.opacity=.19;o.material.depthWrite=false;return o}
function face(p,y,z,s){for(let a of [-1,1]){ball(p,ink,a*.22*s,y,z,.066*s,.093*s,.052*s);ball(p,0xffffff,a*.22*s-.014*s,y+.035*s,z+.044*s,.022*s);ball(p,0xff8d88,a*.32*s,y-.115*s,z-.045*s,.075*s,.036*s,.04*s)}}
function relic(p,i,C,D,A,side){
 const B=(c,x,y,z,r,h=r,d=r)=>ball(p,c,x,y,z,r,h,d);
 const X=(c,x,y,z,w,h,d)=>box(p,c,x,y,z,w,h,d);
 const K=(c,x,y,z,r,h,n=16,t=1)=>cyl(p,c,x,y,z,r,h,n,t);
 const R=(c,x,y,z,r,h)=>{let a=ring(p,c,x,y,z,r,h);a.rotation.x=0;return a};
 const gem=(c,x,y,z,r)=>mesh(p,'oct',()=>new T.OctahedronGeometry(),c,x,y,z,r,r*1.6,r);
 const pair=fn=>[-1,1].forEach(fn);
 const spoke=(n,fn)=>{for(let j=0;j<n;j++){let u=Math.PI*2*j/n;fn(Math.sin(u),Math.cos(u),u,j)}};
 const stem=()=>K(D,0,.26,0,.043,.59);
 const petals=(n,r)=>spoke(n,(x,y,u,j)=>B(j%2?C:A,r*x,.35+r*y,0,.11,.22,.058).rotation.z=-u);
 const red=0xe4393b,leaf=0x369a64,night=0x252642;
 switch(i){
 case 20: for(let j=0;j<5;j++)K(j%2?C:gold,0,.08+j*.135,0,.39-.027*(j-1)**2,.15,12);B(D,0,.19,.36,.102);break;
 case 21:spoke(9,(x,y,u,j)=>{let a=B(j%2?0xff8db1:ivory,x*.28,.29,y*.28,.125,.336,.149);a.rotation.order='YXZ';a.rotation.y=u;a.rotation.x=.78});B(gold,0,.44,0,.169);break;
 case 22:stem();spoke(4,(x,y,u,j)=>X(j%2?A:C,x*.27,.42+y*.27,.1,.174,.489,.086).rotation.z=-u-.38);B(gold,0,.42,.167,.109);break;
 case 23:for(let j=0;j<4;j++)K(j%2?ivory:red,0,j*.16,0,.268-j*.024,.16);K(A,0,.65,0,.183,.173);K(D,0,.8,0,.288,.183,10,.02);break;
 case 24:for(let j=-3;j<=3;j++)gem(j%2?C:0xd63d22,j*.136,.458-j*j*.033,0,.139).rotation.z=-j*.44;stem();break;
 case 25:for(let j=-2;j<=2;j++)gem(j%2?A:C,j*.18,.32-.047*Math.abs(j),0,.25-.043*Math.abs(j)).rotation.z=-j*.31;break;
 case 26:for(let j=0;j<3;j++){K(leaf,0,.22+j*.21,0,.49-.091*j,.55,9,.02);K(ivory,0,.32+j*.21,0,.35-.075*j,.401,9,.02)}gem(gold,0,.91,0,.091);break;
 case 27:B(red,0,.36,0,.43,.341,.38);pair(t=>{K(gold,0,.35+t*.328,0,.181,.072);B(A,t*.213,.36,.323,.022,.272,.033)});gem(gold,0,.36,.396,.115);break;
 case 28:K(C,0,.23,0,.34,.387);spoke(3,(x,y,u)=>B(A,x*.29,.32+y*.29,.285,.094,.29,.062).rotation.z=-u);B(gold,0,.32,.355,.103);break;
 case 29:B(night,0,.29,0,.53,.283,.12);B(A,0,.29,.12,.216,.212,.046);B(D,0,.29,.169,.072,.178,.022);pair(t=>gem(C,.33*t,.54,0,.16).rotation.z=-t*.7);break;
 case 30:R(C,0,.32,0,.389,.07);B(0xfff480,0,.32,0,.392,.39,.063);spoke(8,(x,y,u)=>X(ivory,.2*x,.32+.2*y,.078,.026,.344,.024).rotation.z=-u);break;
 case 31:stem();K(C,0,.546,0,.547,.31,12,.06);for(let j=-2;j<=2;j++)B(A,j*.226,.369,0,.117,.091,.135);break;
 case 32:pair(t=>{X(D,t*.128,.29,0,.092,.965,.088).rotation.z=-t*.689;X(A,-t*.117,.119,.048,.287,.061,.057).rotation.z=-t*.69});gem(gold,0,.31,.097,.156);break;
 case 33:pair(t=>{B(C,t*.27,.439,0,.241,.345,.11).rotation.z=-t*.6;B(A,t*.263,.149,0,.193,.152,.103);B(D,t*.374,.52,.104,.088)});B(gold,0,.31,.086,.068,.276,.058);break;
 case 34:X(C,0,.33,0,.101,.715,.107);X(D,0,.466,0,.594,.092,.115);R(A,0,.735,0,.115,.037);pair(t=>X(C,t*.203,.099,0,.53,.086,.093).rotation.z=t*.6);break;
 case 35:K(D,0,.249,0,.263,.489,12,1.19);K(gold,0,.5,0,.365,.11);for(let j=0;j<3;j++)B(ivory,.064*j,.634+.129*j,0,.1+.034*j);break;
 case 36:X(night,0,.294,0,.477,.54,.394);X(C,0,.29,.204,.376,.39,.03);K(D,0,.604,0,.434,.199,4,.23);R(gold,0,.77,0,.123,.032);gem(A,0,.3,.235,.092);break;
 case 37:K(wood,0,.182,0,.115,.447);K(gold,0,.397,0,.138,.096);K(ivory,0,.596,0,.161,.34,10,.33);K(night,0,.789,0,.08,.125,10,.01);break;
 case 38:[red,gold,leaf,0x719aff,0xb969f5].forEach((c,j)=>R(c,0,.132,0,.54-j*.08,.047));pair(t=>B(ivory,t*.43,.064,.098,.212,.113,.091));break;
 case 39:R(gold,0,.347,0,.36,.057);B(D,0,.347,0,.343,.343,.102);spoke(12,(x,y)=>B(A,x*.285,.347+y*.285,.108,.023));X(ivory,0,.444,.116,.042,.239,.043);X(ivory,.089,.307,.119,.22,.042,.04).rotation.z=-.58;break;
 case 40:petals(7,.249);B(red,0,.35,.111,.215);B(0xff8792,0,.37,.269,.109);break;
 case 41:X(night,0,.171,0,.75,.236,.392);X(gold,0,.311,0,.933,.095,.434);X(wood,.114,.47,0,.851,.082,.092).rotation.z=.38;X(C,-.135,.421,0,.188,.42,.227).rotation.z=.38;break;
 case 42:K(night,0,.27,0,.301,.505,12,.45);K(C,0,.49,0,.314,.175);for(let j=-1;j<=1;j++)X(ivory,j*.214,.606,0,.144,.153,.163);break;
 case 43:K(wood,0,.111,0,.21,.261,12,1.43);stem();pair(t=>B(C,t*.161,.488,0,.131,.243,.088).rotation.z=-t*.76);B(A,0,.692,0,.096);break;
 case 44:stem();K(gold,0,.413,0,.108,.303,16,3.4);K(C,0,.567,0,.35,.055);gem(A,0,.74,0,.096);break;
 case 45:for(let j=-2;j<=2;j++){let h=.842-.133*Math.abs(j);X(j%2?C:D,j*.188,h/2,0,.169,h,.266);for(let k=1;k<h*6;k++)X(A,j*.188,k*.14,.14,.108,.063,.023)}break;
 case 46:B(C,0,.32,0,.361);for(let j=-1;j<=1;j++)ring(p,j?gold:A,0,.32+j*.09,0,.548-j*j*.066,.024).rotation.z=-.37;B(ivory,.504,.3,.19,.074);break;
 case 47:pair(t=>{X(C,.202*t,.361,0,.114,.692,.111).rotation.z=t*.452;gem(D,.32*t,.184,0,.143)});gem(A,0,.313,0,.136);break;
 case 48:{let cube=X(C,0,.359,0,.523,.523,.523);cube.rotation.set(.49,.71,.24);R(A,0,.366,0,.479,.029);gem(gold,0,.359,.403,.09);break}
 case 49:petals(10,.332);R(gold,0,.35,.104,.232,.046);gem(0xfff4ac,0,.35,.158,.184);pair(t=>gem(0xb789ff,t*.412,.165,.088,.089));break
 }
}
function vista(o,i,side){
 const D=tones[i-10][0],C=hue[i],A=accents[i-10];
 const mode=(i-20)%6;
 if(mode===0){for(let j=0;j<4;j++)cyl(o,j%2?C:D,0,.16+j*.31,0,1.97-.26*j,.33,6);crest(o,i,0,1.39,0,3.46,1)}
 if(mode===1){for(let j=-1;j<=1;j++){let h=j?.5:1.33;cyl(o,D,1.38*j,h/2,0,.683,h);crest(o,i,j*1.38,h,0,j?1.67:2.27,j+1)}}
 if(mode===2){box(o,D,0,1.05,0,2.9,2.1,1.75);cyl(o,C,0,2.68,0,2.26,1.49,4,.026).rotation.y=.785;for(let j=-1;j<=1;j++)box(o,A,j*.816,.932,.917,.426,1.23,.09);crest(o,i,0,2.085,1.088,2.27,1)}
 if(mode===3){cyl(o,D,0,.62,0,1.73,1.23,12,.78);crest(o,i,0,1.29,0,3.72,1);for(let j=0;j<8;j++){let u=j*.785;ball(o,A,1.4*Math.sin(u),1.22,1.4*Math.cos(u),.166)}}
 if(mode===4){for(let j=-2;j<=2;j++){let h=1.43+.84*Math.cos(j*1.26);cyl(o,j%2?C:D,j*.84,h*.5,0,.49,h,6);ball(o,A,j*.84,h,0,.291)}crest(o,i,0,2.4,0,2.72,side+1)}
 if(mode===5){for(let j=0;j<3;j++){let r=ring(o,j===1?A:C,0,1.85,0,2.13+j*.215,.079);r.rotation.x=.13*j;r.rotation.y=side*j*.27}crest(o,i,0,.682,0,3.22,1)}
}

function crest(parent,i,x,y,z,size,variant=0){
 const p=group(parent,x,y,z);p.scale.setScalar(size);
 const C=hue[i],A=accents[i-10],D=tones[i-10][0],ruby=0xff4858;
 if(i>=20){relic(p,i,C,D,A,variant);p.rotation.y=.09*(variant%3-1);return p}
 const B=(c,x,y,z,r,h=r,d=r)=>ball(p,c,x,y,z,r,h,d);
 const X=(c,x,y,z,w,h,d)=>box(p,c,x,y,z,w,h,d);
 const K=(c,x,y,z,r,h,n=12,t=1)=>cyl(p,c,x,y,z,r,h,n,t);
 const R=(c,x,y,z,r,t)=>{let o=ring(p,c,x,y,z,r,t);o.rotation.x=0;return o};
 const dot=(c,x,y,z,r)=>mesh(p,'oct',()=>new T.OctahedronGeometry(),c,x,y,z,r,r*1.47,r);
 switch(i){
 case 10:
 K(ivory,0,.16,0,.174,.5,12,.76);B(D,0,.34,0,.62,.122,.62);B(C,0,.42,0,.644,.343,.644);
 for(let j=0;j<7;j++){let u=j*6.283/7;B(A,.47*Math.sin(u),.637,.47*Math.cos(u),.084,.052,.084)}
 B(A,0,.756,0,.125,.047,.125);break;
 case 11:
 for(let t of [-1,1]){K(gold,0,.34+t*.351,0,.368,.086);K(t<0?C:A,0,.34+t*.145,0,t<0?.31:.042,.309,10,t<0?.14:7.38);K(D,.317*t,.34,0,.034,.71)}
 dot(gold,0,.77,0,.098);break;
 case 12:
 R(gold,0,.29,0,.404,.082);B(D,0,.29,0,.384,.384,.092);
 for(let j=0;j<12;j++){let a=j*Math.PI/6;X(j%3?C:gold,.47*Math.sin(a),.29+.47*Math.cos(a),0,.12,.18,.14).rotation.z=-a}
 X(A,0,.452,.111,.043,.32,.05);X(ivory,.085,.239,.112,.24,.04,.05).rotation.z=-.55;B(gold,0,.29,.142,.052);break;
 case 13:
 for(let j=0;j<3;j++){K(j%2?D:0x268355,0,j*.227,0,.145,.23);K(C,0,.09+j*.227,0,.17,.05)}
 for(let t of [-1,1])for(let j=0;j<2;j++)B(j?0x329e59:C,t*(.26+.09*j),.39-j*.29,.016,.094,.344,.055).rotation.z=-t*(1+j*.76);break;
 case 14:
 K(0xf2a657,0,.15,0,.18,.42,14,1.9);B(C,0,.412,0,.394);B(ivory,0,.645,0,.28,.155,.275);B(ruby,0,.81,0,.133);
 for(let j=0;j<8;j++)X(j%2?0x46cdd4:gold,.37*Math.sin(j*.785),.506,.37*Math.cos(j*.785),.048,.134,.044).rotation.z=j;break;
 case 15:
 R(wood,0,.315,0,.404,.066);for(let j=0;j<4;j++)X(gold,0,.315,.001,.054,1.17,.058).rotation.z=j*.7854;
 B(D,0,.315,.049,.264,.264,.07);dot(ruby,0,.32,.126,.159).rotation.z=-.52;break;
 case 16:
 for(let t of [-1,1])for(let j=0;j<3;j++)B(j%2?D:0x3a1957,t*(.27+.17*j),.21+j*.104,0,.117,.317,.074).rotation.z=-t*.68;
 B(0x411e6c,0,.221,0,.292,.255,.176);for(let t of [-1,1]){K(D,t*.157,.47,0,.139,.333,5,.01).rotation.z=-t*.38;B(A,t*.114,.22,.171,.044)}break;
 case 17:
 for(let t of [-1,1]){B(t<0?A:0xff83ca,t*.24,.087,0,.196,.128,.115).rotation.z=.32;X(gold,t*.24+.133,.371,0,.064,.588,.061)}
 X(gold,.133,.66,0,.546,.141,.067).rotation.z=.14;break;
 case 18:
 B(0x795afa,0,.31,0,.308);ring(p,gold,0,.31,0,.566,.032).rotation.z=.5;R(A,0,.31,0,.524,.029);
 B(ivory,.49,.58,0,.102);dot(gold,-.41,.654,0,.087);break;
 case 19:
 for(let j=-2;j<=2;j++){let h=.53-.117*Math.abs(j);K(gold,j*.225,h/2,0,.151,h,6,.48).rotation.z=-j*.169;dot(j===0?ruby:A,j*.25,h,.046,.112)}
 K(D,0,.048,0,.526,.125);ring(p,gold,0,.109,0,.53,.034);break
 }
 p.rotation.y=.08*(variant%3-1);return p
}
function landmark(o,i,side){
 if(i>=20)return vista(o,i,side);
 const D=tones[i-10][0],C=hue[i],A=accents[i-10];
 const tower=(x,h,c,r=.56)=>cyl(o,c,x,h*.5,0,r,h,12);
 switch(i){
 case 10:case 13:case 14:
 for(let j=-1;j<=1;j++){let k=j?1.42:2.44;let tree=crest(o,j&&i===14?14:i,j*1.38,.21,j?.42:-.38,k);tree.rotation.z=-j*.23;if(i===13){tower(j*1.38,j?1.23:2.45,D,.25);tree.position.y+=j?1.05:2.39;tree.position.z=0}}
 break;
 case 11:
 for(let j=-1;j<=1;j++){let h=j?1.58:3.1;cyl(o,j?0xe48d37:0xffc65c,j*1.36,h*.5,j?.65:0,j?1.15:2.17,h,4,.012).rotation.y=.785}
 crest(o,i,0,3.37,0,1.52);break;
 case 12:
 tower(-1,2.16,wood);tower(1,3.19,D);for(let t of [-1,1])for(let j=0;j<3;j++)cyl(o,gold,t,(t===1?3:2)*(.32+j*.33),0,.624,.14);
 crest(o,i,0,2.15,.59,2.76);break;
 case 15:
 cyl(o,wood,0,.47,0,1.19,.9,8,1.57).scale.x=2.26;tower(0,4.4,wood,.097);
 for(let j=0;j<4;j++)box(o,j%2?C:ivory,0,1.49+j*.65,.19,3.28-.33*j,.66,.147);
 box(o,0xf04251,side*.47,4.19,0,.96,.53,.116);crest(o,i,0,.49,1.37,1.14);break;
 case 16:case 19:
 for(let j=-1;j<=1;j++){
 let h=j?2.32:3.61;box(o,D,j*1.365,h*.5,0,1.193,h,1.32);
 for(let k=0;k<3;k++)box(o,A,j*1.365,.53+.707*k,.677,.278,.428,.046);
 if(i===16)cyl(o,0x4e2066,j*1.365,h+.67,0,.957,1.5,7,.02);
 else for(let k=0;k<2;k++)cyl(o,k?gold:0xfc5527,j*1.365,h+k*.54,0,1.19-k*.27,.69,4,.24).rotation.y=.785
 }
 crest(o,i,0,5.08,0,1.212);break;
 case 17:
 for(let j=-3;j<=3;j++){let h=1.4+1.48*Math.abs(Math.cos(j*1.24));box(o,j%2?D:ivory,j*.57,h/2,0,.524,h,.85);box(o,j%2?0xff6697:C,j*.57,h,0,.52,.17,.851)}
 crest(o,i,0,3.04,0,2.47);break;
 case 18:
 tower(0,1.59,0x4b5593,1.74);ball(o,ivory,0,1.67,0,1.69);ring(o,gold,0,1.68,0,1.76,.104);
 const scope=group(o,0,2.51,0);scope.rotation.z=side*.95;
 cyl(scope,D,0,1.22,0,.442,2.35);cyl(scope,gold,0,2.24,0,.54,.28);cyl(scope,A,0,2.4,0,.43,.07);break
 }
}

const enchantedMaterials=new Map();
function enchantModel(root,o,v){
 if(!v.enchant)return null;
 const e=v.enchant,{tone,shine}=v.magic;
 root.traverse(m=>{
  if(!m.isMesh||!m.material.color||m.material.transparent)return;
  let mat=m.material,c=mat.color.getHex();
  if([0x211d3a,0xfffcf2,0xff8491,0xffffff].includes(c))return;
  const key=mat.uuid+'-'+e;
  if(!enchantedMaterials.has(key)){
   let next=mat.clone(),color=new T.Color(tone);if(mat.userData.coat)coatShader(next,mat.userData.coat);
   let luminance=Math.max(.06,Math.max(mat.color.r,mat.color.g,mat.color.b));
   next.color.lerp(color.multiplyScalar(.36+.7*luminance),e<=2?.85:.66);
   next.metalness=e<=2?.36:.13;next.roughness=e===5?.16:.26;
   next.emissive.setHex(tone);next.emissiveIntensity=e===3?.21:.075;
   enchantedMaterials.set(key,next)
  }
  m.material=enchantedMaterials.get(key)
 });
 const orbit=group(o),flakes=[];
 for(let j=0;j<8;j++){
  let m=mesh(orbit,'oct',()=>new T.OctahedronGeometry(),j%2?tone:shine,0,0,0,1,1,1);
  if(e===4&&j%2===0){
   ball(m,0x42235d,0,0,0,.86);
   for(let k=1;k<=3;k++)ball(m,k===1?shine:tone,k*.75,k*.31,0,.63-k*.13)
  }
  if(e===5&&j%2===0)for(let k=0;k<3;k++)box(m,shine,0,0,0,.25,3,.24).rotation.z=k*Math.PI/3;
  if(e===3)ball(m,shine,0,-.28,0,.62,.55,.63);
  if(e<=2)mesh(m,'oct',()=>new T.OctahedronGeometry(),shine,0,0,0,1.97,.26,.61);
  flakes.push(m)
 }
 return t=>{
  orbit.rotation.y=t*(e===4?1.92:.75);
  flakes.forEach((m,j)=>{
   let a=j*Math.PI/4,p=(t*(e===3?.92:.42)+j*.381)%1,r=.78+.11*Math.sin(a*5+t*2);
   m.position.set(Math.sin(a)*r,e===5?1.78-1.68*p:e===4?.86+.58*Math.sin(a+t):.11+1.58*p,Math.cos(a)*r);
   let k=(e===4?.082:.062)*(.22+.78*Math.sin(p*Math.PI));
   m.scale.set(k,k*(e===3?2.18:e<=2?1.92:1),k);
   m.rotation.set(0,e===4?-a:t*1.7,e===3?.22*Math.sin(t*6+j):e===4?.47:t+a)
  })
 }
}

// Profile lofts use a common topology so differently coloured animals can share buffers.
// Each profile runs bottom to top. Stations specify height, radius X/Z, and centre X/Z.
function loft(stations,sides=16,exponent=1){
 const pos=[],ix=[],uv=[],pow=x=>Math.sign(x)*Math.abs(x)**exponent;
 for(let j=0;j<stations.length;j++){
  const [y,rx,rz=rx,x=0,z=0]=stations[j];
  for(let i=0;i<sides;i++){
   const angle=i*Math.PI*2/sides,k=pos.length/3;
   pos.push(x+Math.max(.0003,rx)*pow(Math.sin(angle)),y,z+Math.max(.0003,rz)*pow(Math.cos(angle)));
   uv.push(i/sides,j/(stations.length-1));
   if(j){
    const next=(i+1===sides)?k+1-sides:k+1;
    ix.push(k-sides,next-sides,k,k,next-sides,next)
   }
  }
 }
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 geo.setIndex(ix);geo.computeVertexNormals();geo.computeBoundingBox();return geo
}
function stroke3(points,radius,sides=6,steps=10){
 const spline=new T.CatmullRomCurve3(points.map(p=>new V(...p)));
 return new T.TubeGeometry(spline,steps,radius,sides,false)
}
function shape3(p,key,fn,c,x,y,z,w=1,h=w,d=w,roll=0){
 let o=mesh(p,'sculpt/'+key,fn,c,x,y,z,w,h,d);o.geometry.userData.shapeKey=key;o.rotation.z=roll;return o
}
function form(p,key,c,x,y,z,w=1,h=w,d=w,roll=0){
 return shape3(p,key,()=>loft(profiles[key][0],profiles[key][1],profiles[key][2]),c,x,y,z,w,h,d,roll)
}
const profiles={
 cheeks:[[[-1,0],[-.947,.418,.453,0,.028],[-.78,.76,.74,0,.041],[-.55,.933,.908],[-.31,1.01,.985],[-.025,.998,1],[.27,.936,.957],[.553,.824,.847],[.794,.61,.647],[.94,.37,.39],[1,0]],22,.9],
 bread:[[[-1,0],[-.935,.54],[-.77,.804],[-.496,.953],[-.236,1],[.08,.977],[.408,.849],[.723,.655],[.93,.36],[1,0]],16,.93],
 paw:[[[-1,0],[-.932,.655,.69,0,.04],[-.746,.916,.897,0,.08],[-.39,1,.985,0,.055],[.08,.978,1],[.515,.816,.787,0,-.073],[.847,.484,.44,0,-.117],[1,0,0,0,-.174]],12,.875],
 ear:[[[-.65,0],[-.48,.77,.87],[-.26,1,1],[.09,.92,.846,.07],[.37,.688,.652,.154,.04],[.62,.45,.443,.262,.073],[.844,.237,.254,.378,.115],[.948,.12,.142,.446,.123],[.992,0,0,.468,.114]],14,.88],
 petal:[[[-1,0],[-.77,.312,.24,0,.04],[-.4,.743,.598,0,.053],[.022,.971,.9,0,.07],[.371,1,1,0,-.14],[.72,.831,.751,0,-.493],[.951,.39,.382,0,-.782],[1,.002,.002,0,-.86]],12],
 leaf:[[[-1,0],[-.73,.546,.451],[-.22,.97,.912],[.12,1,1],[.485,.792,.741,0,-.151],[.724,.541,.533,0,-.435],[1,.004,.004,0,-.92]],10],
 plume:[[[-.11,0],[-.054,.433,.55],[.13,1,1],[.365,.937,.945,.135],[.617,.728,.717,.36,-.06],[.816,.438,.45,.673,-.168],[.988,.012,.012,1.145,-.35]],12],
 horn:[[[-.08,0],[-.023,.82],[.023,1],[.197,.96,.954,.092,-.041],[.43,.686,.694,.363,-.368],[.62,.481,.492,.625,-1.04],[.81,.308,.317,.736,-2.21],[1,.016,.016,.616,-3.86]],12],
 feather:[[[-.995,0],[-.81,.516,.61],[-.534,.853,.836],[-.182,1,1],[.18,.956,.946,.051],[.562,.718,.677,.18,-.073],[.836,.385,.352,.407,-.35],[1,.012,.012,.662,-.62]],12],
 fang:[[[-1,.01,.01,0,.38],[-.665,.496,.375,0,.17],[-.181,.817,.796],[.26,1,1,0,-.21],[.737,.921,.901,0,-.44],[1,0,0,0,-.51]],9],
 drop:[[[-1,0],[-.922,.412],[-.72,.805],[-.46,.966],[-.204,1],[.16,.863],[.51,.581],[1,.012]],12],
 bud:[[[-1,0],[-.7,.78],[-.33,1],[.12,.998],[.53,.814],[.818,.543],[.92,.285],[1,0]],10],
 knot:[[[-1,0],[-.84,.807],[-.36,1],[.29,.841],[.75,.511],[1,0]],8,.69]
};
// A curved tube with a custom radius at every station for tails and fur tips.
function tailSweep(points,radii,sides=10,steps=18){
 const path=new T.CatmullRomCurve3(points.map(p=>new V(...p)));
 const frames=path.computeFrenetFrames(steps,false),p=[],uv=[],indices=[];
 for(let j=0;j<=steps;j++){
  const t=j/steps,q=t*(radii.length-1),i=Math.min(Math.floor(q),radii.length-2),r=Math.max(.001,T.MathUtils.lerp(radii[i],radii[i+1],q-i)),origin=path.getPointAt(t);
  for(let a=0;a<sides;a++){
   const theta=2*Math.PI*a/sides,pt=origin.clone().addScaledVector(frames.normals[j],Math.cos(theta)*r).addScaledVector(frames.binormals[j],Math.sin(theta)*r);
   p.push(...pt.toArray());uv.push(a/sides,t);
   if(j){
    const m=j*sides+a,n=j*sides+(a+1)%sides;
    indices.push(m-sides,n-sides,m,m,n-sides,n)
   }
  }
 }
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(indices);geo.computeVertexNormals();return geo
}
const closeMaterials=new Map();
function glaze(m,type){
 const key=m.material.uuid+':'+type;
 if(!closeMaterials.has(key)){
  let mat=m.material.clone();
  if(type==='glass'){mat.roughness=.15;mat.metalness=.08}
  if(type==='light'){mat.emissive.copy(mat.color);mat.emissiveIntensity=.51}
  if(type==='metal'){mat.roughness=.28;mat.metalness=.27}
  if(type==='plush'){mat.roughness=.94}
  closeMaterials.set(key,mat)
 }
 m.material=closeMaterials.get(key);return m
}
function detail(m){m.userData.fine=true;return m}
function jewelEyes(a,k,iris,shine,base=0x211d3a,shape=0){
 const lens=group(a);lens.scale.set(k*(shape===2?1.1:1),k*(shape===1?.9:1),k);
 ball(lens,base,0,.003,0,.104,.127,.061);
 const l=ball(lens,iris,0,-.019,.022,.092,.105,.053);
 glaze(l,'glass');
 const pupil=ball(lens,base,0,.016,.045,shape===3?.039:.071,.085,.041);
 glaze(pupil,'glass');
 ball(lens,0xfffcf2,-.033,.049,.081,.032,.031,.014);
 detail(glaze(ball(lens,0xfffcf2,.038,.016,.084,.012,.012,.008),'light'));
 detail(ball(lens,shine,.029,-.084,.061,.029,.012,.009)).rotation.z=.41;
 return lens
}
// Markings are computed from the original head surface, so they follow the silhouette.
function coatShader(mat,kind){
 const code={
  brush:'float edge=furV-.686+.027*cos(12.566*furU);',
  ringtail:'float edge=furV-.718;diffuseColor.rgb*=.61+.39*smoothstep(-.19,.19,cos(furV*37.7));',
  dragonTail:'float edge=furV-.826+.053*cos(18.8495*furU);',
  fox:'float edge=min(p.z-.18,(-.07-.17*cos(4.1*a)+.17*a)-p.y);',
  bird:'float edge=min(p.z-.28,.56-length(vec2((a-.352)*.94,(p.y+.075)*.84)));edge=max(edge,min(p.z-.32,-.24-p.y));',
  bear:'float edge=min(p.z-.33,-.17+.184*a-p.y);',
  cat:'float edge=min(p.z-.23,.05-.5*a+.45*a*a-p.y);',
  whale:'float edge=-.119+.04*cos(5.*p.x)-p.z;',
  aqua:'float edge=-.148+.04*cos(5.*p.x)-p.y;',
  bib:'float edge=min(p.z-.43,.692-length(p.xy*vec2(1.1,.81)));',
  owl:'float edge=min(p.z-.2,.533-length(vec2(a-.399,(p.y-.068)*.9)));',
  otter:'float edge=min(p.z-.235,-.068-.055*cos(8.*p.x)-p.y);'
 }[kind];
 if(!code)return mat;
 mat.userData.coat=kind;
 mat.customProgramCacheKey=()=>'coat3-'+kind;
 mat.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec3 coatCoord; varying vec2 coatUV;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n coatCoord=position;coatUV=uv;');
  shader.fragmentShader='varying vec3 coatCoord; varying vec2 coatUV;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec3 p=coatCoord;float furV=coatUV.y;float furU=coatUV.x;
   float a=abs(p.x);
   ${code}
   float softness=max(.012,fwidth(edge)*.88);
   float marking=smoothstep(-softness,softness,edge);
   float crown=smoothstep(-1.,.93,p.y);
   diffuseColor.rgb*=mix(vec3(.68,.52,.64),vec3(1.065,1.11,1.06),crown);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.91,.747)*(.83+.17*crown)+.05*diffuseColor.rgb,marking*.97);
  `)
 };
 return mat
}
function coat(m,kind){
 const key='coat-'+kind+m.material.uuid;
 if(!closeMaterials.has(key)){
  const mat=m.material.clone();mat.roughness=.96;
  closeMaterials.set(key,coatShader(mat,kind))
 }
 m.material=closeMaterials.get(key);return m
}

// Collapse rigid detail into one indexed vertex-colour mesh. Keep articulated pivots separate.
const bakedMats=new Map();
function bakedMaterial(finish){
 if(bakedMats.has(finish))return bakedMats.get(finish);
 const options={vertexColors:true};
 const mat=finish==='stone'?new T.MeshLambertMaterial(options):
   finish==='luminous'?new T.MeshBasicMaterial(options):
   new T.MeshStandardMaterial({...options,roughness:finish==='brass'?.29:.61,metalness:finish==='brass'?.25:.043});
 bakedMats.set(finish,mat);return mat
}
const studioBalls=[[7,5],[10,7],[14,9],[20,13]].map(([i,j])=>new T.SphereGeometry(1,i,j));
function bakeParts(parent,finish='paint',limit=1){
 const inputs=[];parent.updateWorldMatrix(true,true);
 const inv=parent.matrixWorld.clone().invert();let count=0,total=0;
 parent.traverseVisible(m=>{
  if(!m.isMesh||m.isInstancedMesh||m.material.map||m.material.transparent||m.material.vertexColors)return;
  const matrix=new T.Matrix4().multiplyMatrices(inv,m.matrixWorld);
  let geometry=m.geometry;
  if(geometry===shapes.get('b')||geometry===shapes.get('smooth')){
   const scale=matrix.getMaxScaleOnAxis()*limit;
   geometry=studioBalls[scale<.055?0:scale<.141?1:scale<.388?2:3]
  }
  inputs.push([m,matrix,geometry]);count+=geometry.attributes.position.count;total+=geometry.index?.count??geometry.attributes.position.count
 });
 if(!total)return;
 const pos=new Float32Array(count*3),norm=new Float32Array(count*3),tint=new Float32Array(count*3);
 const index=count>65535?new Uint32Array(total):new Uint16Array(total);
 let offset=0,dest=0;
 const p=new V(),n=new V(),nm=new T.Matrix3();
 for(const [m,mat,geo] of inputs){
  const {position,normal}=geo.attributes,base=m.material.color,flipped=mat.determinant()<0;
  nm.getNormalMatrix(mat);
  for(let i=0;i<position.count;i++){
   p.fromBufferAttribute(position,i).applyMatrix4(mat);n.fromBufferAttribute(normal,i).applyNormalMatrix(nm);
   const k=3*(i+offset),shade=finish==='luminous'?1:1-.118*(1-n.y);
   p.toArray(pos,k);n.toArray(norm,k);
   tint[k]=base.r*shade;tint[k+1]=base.g*shade;tint[k+2]=base.b*(.32+.68*shade)
  }
  const ids=geo.index?.array;
  for(let i=0;i<(ids?.length??position.count);i+=3){
   index[dest++]=offset+(ids?ids[i]:i);
   const b=i+(flipped?2:1),c=i+(flipped?1:2);
   index[dest++]=offset+(ids?ids[b]:b);index[dest++]=offset+(ids?ids[c]:c)
  }
  offset+=position.count;m.removeFromParent()
 }
 const geo=new T.BufferGeometry();
 geo.setIndex(new T.BufferAttribute(index,1));
 for(const [key,buffer] of [['position',pos],['normal',norm],['color',tint]])geo.setAttribute(key,new T.BufferAttribute(buffer,3));
 geo.computeBoundingSphere();geo.computeBoundingBox();
 for(let n of [...parent.children])if(n.isGroup&&!n.getObjectByProperty('isMesh',true))parent.remove(n);
 const model=new T.Mesh(geo,bakedMaterial(finish));model.name='studio-'+finish;parent.add(model);return model
}
function medallion(parent,x,y,z,r,points,color,inner=.51){
 let key='medal'+points+'-'+inner;
 return shape3(parent,key,()=>{
  let s=new T.Shape();
  for(let j=0;j<points*2;j++){
   const a=j*Math.PI/points,rad=j%2?inner:1;const px=Math.sin(a)*rad,py=Math.cos(a)*rad;
   if(j===0)s.moveTo(px,py);else s.lineTo(px,py)
  }
  s.closePath();return new T.ExtrudeGeometry(s,{depth:.12,bevelThickness:.055,bevelSize:.054,bevelSegments:2})
 },color,x,y,z,r,r,r)
}
function cabochon(p,x,y,z,r,c,floral=false){
 let mount=group(p,x,y,z);
 mount.scale.setScalar(r);
 cyl(mount,0xa35424,0,0,0,.97,.293,24).rotation.x=Math.PI/2;
 ring(mount,0xffbe35,0,0,.14,.835,.144).rotation.x=0;
 ball(mount,c,0,0,.107,.751,.751,.391);
 if(floral)medallion(mount,0,0,.485,.612,5,ivory);
 else ball(mount,0xfffcde,-.261,.334,.447,.179,.113,.052).rotation.z=.541;
 return mount
}

function pet(p,id){
 const {w,s,r,name:n}=kinds[id],has=re=>re.test(n),o=group(p),core=group(o),motion=[],blink=[];
 const palette=[[0x84cc5b,0xf3a459,0xffdf75,0xd9834d,0x85dbb1],[0x8bc4ff,0xffbce5,0xdfdcff,0xffde9e,0x92eee8],[0xafdfff,0xe5f7ff,0x5895cf,0x829dde,0x85e6e8],[0xef6845,0x773b51,0xff9b42,0xc23b3c,0x613552],[0x7854c0,0x5263ad,0x9d7eed,0xe888de,0x429fd1],[0xf9b741,0xe98b3f,0x49b7ab,0xf4d985,0xcb6440],[0xff98ad,0xbd5878,0xffc7cc,0xd87c9a,0x97ba73],[0x31c7b8,0x439ad6,0x8875d3,0xff816a,0x69dfe4],[0x657ad3,0x3b508d,0xc38bef,0x568aa0,0xffbe37],[0x6de8d9,0x639ae7,0xb881fa,0xff9bce,0x8bc5fb],...tones][w];
 const col=palette[(s*3+Math.floor(s/5))%5],cream=0xfff1d5,black=0x211d3a,rose=0xff8491,white=0xfffcf2,
 dark=new T.Color(col).multiplyScalar(.47).getHex(),light=new T.Color(col).lerp(new T.Color(white),.36).getHex(),
 jewel=[0xabe369,0x4ce4ba,0x58c9ff,0xde86ff,0xffbe20][r],trim=r===4?gold:palette[(s+2)%5];
 const B=(a,c,x,y,z,u,v=u,q=u,rot=0)=>{let m=ball(a,c,x,y,z,u,v,q);m.rotation.z=rot;return m},
 H=(a,c,x,y,z,u,h,rot=0)=>{let m=cyl(a,c,x,y,z,u,h,8,.018);m.rotation.z=rot;return m},
 gem=(a,c,x,y,z,k)=>mesh(a,'oct',()=>new T.OctahedronGeometry(),c,x,y,z,k,k*1.46,k),
 limb=(a,c,v1,v2,t)=>{let start=new V(...v1),end=new V(...v2),v=end.clone().sub(start),m=cyl(a,c,...start.lerp(end,.5).toArray(),t,v.length(),8,.79);m.quaternion.setFromUnitVectors(new V(0,1,0),v.normalize());B(a,c,...v2,t*.83);return m},
 sides=fn=>[-1,1].forEach(fn), sway=(m,axis='z',dist=.22,hz=3,phase=0)=>{motion.push([m,axis,m.rotation[axis],dist,hz,phase]);return m};
 function eyes(a,z,y=0,x=.234,k=1){
 const iris=w<10?[0x368668,0x895fc3,0x268fcd,0xd34713,0x9249bc,0xc67615,0xca477d,0x109ab9,0x584fd2,0x2abbaa][w]:tones[w-10][0];
 sides(t=>{
  let eye=group(a,t*x,y,z);
  eye.rotation.y=t*.21;
  blink.push(eye);
  jewelEyes(eye,k,iris,light,black,dragon||snake?3:owl?2:fox?1:0);
  const cheek=group(a,t*(x+.104*k),y-.116*k,z-.047*k);
  cheek.rotation.y=t*.54;cheek.rotation.z=t*.12;
  B(cheek,rose,0,0,0,.083*k,.036*k,.026*k);
  for(let j=-1;j<=1;j++)detail(B(cheek,cream,j*.032*k,.005*k,.025*k,.006*k,.011*k,.004*k,-.31));
  if(!frog&&!jelly&&!marine&&!bug&&!crab&&!panda&&!dragon&&!owl&&!has(/浣熊/)){
   let brow=detail(B(a,fox||cat||peng||panda?dark:cream,t*(x+.014),y+.167*k,z-.066*k,.066*k,.022*k,.03*k,t*(dragon?.38:-.18)));
   brow.rotation.y=t*.36
  }
 })
 }
 function leaves(a,x,y,z,c=0x60b460){for(let t of [-1,1])B(a,c,x+t*.083,y+.07,z,.066,.16,.051,-t*.9)}
 function flower(a,x,y,z,k=1){for(let j=0;j<5;j++)B(a,0xff7097,x+.105*k*Math.sin(1.257*j),y+.105*k*Math.cos(1.257*j),z,.075*k,.09*k,.051*k,-j*1.257);B(a,gold,x,y,z+.035,.069*k)}
 function wings(a,x,y,z,type){
 sides(t=>{let wing=group(a,t*x,y,z);sway(wing,'y',t*.46,type===2?10:4);sway(wing,'z',t*.15,5);
 if(type===2){for(let j of [0,1]){let k=j?-.15:.32;
 for(let i=-2;i<=2;i++){
  const a=i*.37+t*.075;
  detail(B(wing,cream,.33*t+.204*Math.sin(a),k+(j?-1:1)*.307*Math.cos(a),.081,.023));
 }
 detail(form(wing,'petal',gold,t*.274,k,.09,.038,.135,.018,-t*.65));B(wing,dark,t*.33,k,0,.285,.42,.065,t*(j?.8:-.61));B(wing,j?trim:light,t*.33,k,.045,.246,.36,.053,t*(j?.8:-.61));B(wing,j?light:trim,t*.41,k,.099,.091,.12,.021)}}
 else if(type===1){
 let bat=has(/蝠/),edge=bat?dark:trim;
 let shape=new T.Shape();shape.moveTo(0,-.12);shape.lineTo(.19,.55);shape.lineTo(.58,.86);shape.quadraticCurveTo(.94,.76,1.043,.17);shape.quadraticCurveTo(.73,.34,.686,-.029);shape.quadraticCurveTo(.47,.161,.37,-.15);shape.quadraticCurveTo(.22,.021,0,-.12);
 let membrane=mesh(wing,'dragonWing',()=>new T.ExtrudeGeometry(shape,{depth:.052,bevelSegments:2,bevelThickness:.016,bevelSize:.01,curveSegments:8}),bat?col:light,0,0,0,1,1,1);
 if(t<0){membrane.rotation.y=Math.PI;membrane.position.z=.052}
 for(let j=0;j<3;j++){
  detail(B(wing,cream,t*(.827-.055*j),.285+.104*j,.061,.019+j*.006));
  detail(B(wing,trim,t*(.526-.027*j),.162+.078*j,.057,.027,.038,.011))
 }
 const knuckle=[t*.58,.86,.061];limb(wing,edge,[0,0,0],[t*.19,.55,.061],.046);limb(wing,edge,[t*.19,.55,.061],knuckle,.041);
 for(let [x,y] of [[1.043,.17],[.686,-.029],[.37,-.15]])limb(wing,edge,knuckle,[t*x,y,.061],.022);
 H(wing,edge,.607*t,.913,.065,.051,.212,-t*.37);wing.scale.setScalar(.78)
 }else if(type===3){for(let j=0;j<2;j++){let q=j?.155:.277;B(wing,light,.26*t,q,0,.31,.16,.054,t*(j?-.38:.65));B(wing,cream,.29*t,q,.035,.215,.098,.037,t*(j?-.38:.65))}}
 else{
  for(let j=0;j<5;j++){
   let plume=form(wing,'feather',j===4?trim:j%2?light:cream,t*(.223+j*.051),.017+j*.097,-j*.036,.084+j*.012,.351+j*.047,.078,-t*(1.625-j*.196));
   if(t<0)plume.rotation.y=Math.PI;
   let rib=detail(form(wing,'feather',j===4?gold:j%2?cream:light,t*(.223+j*.051),.017+j*.097,-j*.036+.067,.018,.31+j*.04,.014,-t*(1.625-j*.196)));
   if(t<0)rib.rotation.y=Math.PI
  }
  for(let j=0;j<3;j++)form(wing,'petal',j===2?light:ivory,t*(.213+j*.026),.113+j*.099,.093-j*.023,.091,.265,.079,-t*1.021)
 }
 })}
 function tailFan(a,count,feather){
  for(let j=0;j<count;j++){
   const i=j-(count-1)/2,t=i*.318,q=group(a,0,.368,-.4-Math.abs(i)*.039);
   q.rotation.z=-t;q.rotation.x=-.21+.034*Math.abs(i);
   sway(q,'z',.047,1.87,j*.476);sway(q,'x',.058,2.25,j*.826);
   q.scale.y=1-.045*Math.abs(i);
   if(feather){
    const peacock=[0x23788b,0x2db6bd,0x249879,0x39b78d];
    form(q,'petal',peacock[(j+w)%4],0,.785,0,.25,.842,.072);
    form(q,'petal',light,0,1.241,.06,.181,.289,.052);
    form(q,'drop',0x1566a8,0,1.212,.108,.123,.193,.043);
    B(q,0x302d74,0,1.149,.131,.077,.091,.034);
    detail(B(q,0xffdc58,0,1.157,.16,.042));
    detail(shape3(q,'featherRib',()=>stroke3([[0,.18,.046],[0,.571,.079],[0,1.174,.09]],.012,5,6),gold,0,0,0));
   }else{
    let fan=group(q);
    fan.rotation.y=(i<0?Math.PI:0)+.17*i;
    const tailTone=[dark,col,light,col,dark][Math.abs(i)];
    const pts=[[0,0,0],[.047,.412,-.012],[-.082,.806,-.113],[-.023,1.163,-.128],[.201,1.626,-.16]];
    const brush=shape3(fan,'nineBase',()=>tailSweep(pts,[.075,.176,.218,.199,.002],14,26),tailTone,0,0,0);
    coat(brush,'brush');
    for(let l of [-1,1]){
     let wisp=detail(form(fan,'plume',cream,l*.126,1.117,-.123,.079,.222,.073,-l*.25));
     if(l<0)wisp.rotation.y=3.14
    }
   }
  }
 }
 function antler(a,t){
  const bone=r>2?gold:0x9d5235;
  const b=group(a,t*.26,.249,0);
  form(b,'horn',bone,0,.004,0,.068,.575,.047,-t*.39);
  form(b,'horn',bone,.091*t,.199,-.034,.046,.282,.043,-t*.996);
  form(b,'horn',bone,.185*t,.381,-.1,.034,.162,.026,-t*1.16);
  const band=ring(b,gold,.041*t,.103,-.002,.062,.016);band.rotation.z=-t*.43;
  if(r>1)detail(form(b,'drop',jewel,.326*t,.226,-.102,.044,.083,.037))
 }
 function finBody(){
  const ray=has(/鳐/),squid=has(/乌贼/),shark=has(/鲨/),whale=has(/鲸|鲲/),dolphin=has(/豚/);
  head.position.set(0,.77,0);
  let fish=shape3(head,'swimmer',()=>loft([[-1,0],[-.962,.412],[-.772,.76],[-.51,.963],[-.212,1],[.138,.919],[.476,.672],[.705,.362],[.93,.189],[1,.006]],22),c,0,0,-.244,ray?.79:shark?.528:.65,1.02,ray?.24:shark?.444:.528);
  fish.rotation.x=-Math.PI/2;
  coat(fish,'whale');
  eyes(head,shark?.698:.712,ray?.06:.061,ray?.235:.226,.914);
  const fin=group(head,0,-.014,-1.011);sway(fin,whale?'x':'y',.41,3.35);
  if(!squid){
   if(shark&&!ray)fin.rotation.z=Math.PI/2;
   sides(t=>{
    const fluke=form(fin,'feather',jewel===gold?gold:light,t*.188,.107,-.286,.182,.394,.071,-t*.81);
    fluke.rotation.x=-.92;
    detail(form(fin,'feather',trim,t*.207,.121,-.294,.073,.316,.048,-t*.8)).rotation.x=-.92;
    const flipper=group(head,t*(ray?.534:.492),-.091,-.136);
    flipper.rotation.y=t*.538;
    form(flipper,'feather',dark,t*(ray?.332:.202),0,0,ray?.371:.191,ray?.659:.428,.077,-t*1.67).rotation.order='ZXY';
    flipper.children[0].rotation.y=t*1.12;
    for(let j=0;j<3;j++)detail(form(flipper,'feather',j%2?light:trim,t*(.178+.11*j),.012,.035*j,.038,.125,.021,t*1.44));
    sway(flipper,'z',.217*t,3.24);
   });
   if(dolphin||shark)form(head,'horn',dark,0,.352,-.3,.103,.433,.147);
   if(has(/鲲/)){wings(head,.451,.164,-.333,0);sides(t=>form(head,'horn',gold,t*.246,.422,.151,.091,.393,.063,-t*.304))}
   if(shark){
    for(let j=-2;j<=2;j++)form(head,'fang',white,.05*j,-.11,.75-.013*Math.abs(j),.022,.044,.017)
   }
   if(dolphin||shark)B(head,c,0,-.02,.764,.184,.101,.183);
   else detail(shape3(head,'fishSmile',()=>stroke3([[-.094,.012,0],[0,-.026,.007],[.094,.012,0]],.011,6,12),black,0,-.067,.775))
  }else{
   for(let j=-3;j<=3;j++){
    const arm=group(head,j*.142,-.369,-.11);sway(arm,'x',.39,3,j);
    form(arm,'plume',light,0,0,0,.096,.585,.106,Math.PI+j*.177)
   }
  }
  if(has(/鲸/)){
   for(let j=-1;j<=1;j++){
    const spray=group(head,.037*j,.501,-.266);spray.rotation.z=-j*.56;
    form(spray,'drop',0x9df1ff,0,.128,0,.044,.173,.045,Math.PI);
    const drop=form(spray,'drop',0xb7f2ff,.014,.364,0,.078,.119,.092,Math.PI);
    sway(drop,'z',.21,4,j)
   }
  }
  if(has(/灯笼/)){
   shape3(head,'angler',()=>stroke3([[0,.463,-.23],[0,.821,.025],[0,.786,.494],[0,.659,.535]],.024),dark,0,0,0);
   glaze(B(head,gold,0,.597,.535,.117),'light')
  }
  if(has(/小丑/))for(const [z,r] of [[-.46,.564],[.1,.655]]){let b=ring(head,ivory,0,0,z,r,.046);b.scale.y=.818;b.rotation.x=0}
 }

 const marine=has(/鱼$|鲸$|鲨$|鲲$|鳐$|豚$|乌贼$/)&&!has(/章鱼/),avian=has(/鸡|雀$|鸽|鸭|鹅|燕|鹤|鹰|凤|鸮|企鹅/),bug=has(/蝶|蜂|甲虫|萤$/),crab=has(/蟹|虾|蝎/),jelly=has(/章鱼|水母/),snake=has(/蛇$/),seal=has(/海豹|海象/),turtle=has(/龟/),frog=has(/蛙/),dragon=has(/龙$/)&&!has(/龙虾/),hoof=has(/牛|鹿|羊|马|麒麟|独角兽/),fox=has(/狐|狼/),cat=has(/猫|虎|闪光豹/)&&!has(/熊猫|猫头鹰/),bunny=has(/兔/),lion=has(/狮/),peng=has(/企鹅/),owl=has(/鸮/),panda=has(/熊猫/);
 function paws(x,z,color,isHoof){
  const foot=group(core,x,.119,z),t=Math.sign(x);
  foot.rotation.y=t*.107;
  form(foot,'paw',color,0,0,0,isHoof?.135:bunny?.182:.161,.116,bunny?.249:.19);
  if(isHoof){
   if(has(/牛|羊|鹿/))detail(B(foot,black,0,-.044,.177,.011,.046,.012));
   detail(B(foot,light,0,.069,-.02,.137,.027,.137))
  }else if(avian||frog){
   for(let i=-1;i<=1;i++)detail(B(foot,color,i*.074,-.041,.133,.045,.045,i?.093:.128)).rotation.y=i*.258
  }else{
   for(let i=-1;i<=1;i++){
    const toe=detail(B(foot,color,i*.074,-.013,(bunny?.185:.13)-.021*i*i,.063,.074,.081));
    toe.rotation.y=i*.31;
    if(dragon||lion)detail(form(foot,'fang',ivory,i*.074,-.036,.2-.027*i*i,.022,.054,.021)).rotation.x=-1.2
   }
   detail(B(foot,rose,0,-.112,.002,.083,.009,.075))
  }
 }
 function plumedEar(ear,t){
  let size=fox?.386:dragon?.284:.3;
  ear.rotation.z=-t*(fox?.406:cat?.296:.59);
  let tip=form(ear,'ear',c,0,.103,0,.225,size,.158);
  // Mirror by baking the profile, never by a negative instance scale.
  if(t<0)tip.rotation.y=Math.PI;
  let inner=form(ear,'ear',dragon?light:0xff998d,.003*t,.124,.059,.146,size*.78,.108);
  if(t<0)inner.rotation.y=Math.PI;
  detail(form(ear,'plume',cream,t*.057,-.014,.147,.052,.142,.032,-t*.4));
  detail(form(ear,'plume',cream,-t*.027,.006,.146,.041,.09,.028,t*.46))
 }
 function muzzle(){
  const bovine=has(/牛|马|麒麟|独角兽/),mouse=has(/鼠|貂/),dog=has(/犬|狼/),tiger=has(/虎|豹/);
  if(bovine){
   const snout=group(head,0,-.135,.437);
   form(snout,'bread',has(/牛/)?0xffb098:cream,0,0,.042,.232,.136,.148);
   sides(t=>B(snout,dark,t*.092,.014,.174,.029,.034,.014,t*.28));
   detail(shape3(snout,'smile',()=>stroke3([[-.065,.013,0],[0,-.012,.012],[.065,.013,0]],.008,5,8),0x85474c,0,-.061,.161));
   return
  }
  sides(t=>{
   B(head,white,t*.065,-.119,.481,tiger||dog?.104:.084,tiger?.084:.068,dog?.088:.06);
   if(fox||cat||dog||lion||seal)for(let j=0;j<3;j++){
    detail(B(head,0xa87a67,t*(.075+(j%2)*.028),-.107-j*.015,(dog?.562:.535)-.01*(j%2),.0065))
   }
  });
  const nose=bunny||mouse?0xcd6478:black;
  let button=form(head,'knot',nose,0,-.077,dog?.551:.531,mouse?.043:dog?.081:.055,.047,.04,Math.PI);
  glaze(button,'glass');
  detail(B(head,0xffe4d5,-.013,-.067,dog?.589:.57,.012,.007,.005));
  if(dog||has(/熊/)&&!panda){
   B(head,0x712936,0,-.174,.484,.077,.067,.036);
   B(head,0xff8797,0,-.204,.507,.056,.056,.025);
   detail(B(head,0xcd4669,0,-.197,.533,.004,.023,.004))
  }else if(bunny||mouse){
   sides(t=>detail(form(head,'knot',white,t*.022,-.18,.49,.022,.048,.019)))
  }else{
   detail(shape3(head,'whiskerSmile',()=>stroke3([[-.092,-.026,0],[-.04,-.039,.006],[0,0,0],[.04,-.039,.006],[.092,-.026,0]],.007,5,14),0x663043,0,-.114,.535))
  }
 }
 function softTail(parent){
  const tail=group(parent,.118,.482,-.506);
  const raccoon=has(/浣熊/),puff=fox||raccoon||has(/松鼠/),curl=cat||has(/松鼠|犬|虎|豹/);
  const line=curl?[[0,0,0],[.254,.06,-.227],[.537,.31,-.367],[.518,.596,-.285],[.397,.727,-.185]]:
   [[0,0,0],[.232,.081,-.207],[.398,.237,-.418],[.517,.514,-.565],[.581,.787,-.577]];
  const profile=puff?[.076,.144,.205,.17,.01]:dragon?[.178,.124,.096,.063,.001]:[.064,.071,.076,.093,.011];
  const code=puff?'brush':dragon?'dragon':'cat';
  const label=code+(curl?'curl':'fan');
  const plume=shape3(tail,label,()=>tailSweep(line,profile,12,18),col,0,0,0);
  coat(plume,raccoon||has(/虎/)?'ringtail':dragon?'dragonTail':'brush');
  sway(tail,'y',puff?.366:.567,dragon?2.4:3.6);sway(tail,'z',.12,2.27,1.5)
 }

 let head=group(core,0,1.02,.117),c=peng?0x243756:panda?white:has(/蜂/)?gold:col;
 if(marine){
 finBody();
 }else if(jelly||crab||bug){
 head.position.set(0,jelly?1.05:.864,0);
 form(head,'cheeks',c,0,0,0,crab?.615:.536,jelly?.546:.459,.48);B(head,cream,0,-.119,.16,.448,.302,.345);eyes(head,.448,0,.198,.92);
 if(jelly){let oct=has(/章鱼/);if(!oct){B(head,light,0,-.114,0,.697,.196,.591);for(let j=-2;j<=2;j++)B(head,ivory,j*.145,.235,.329,.04,.047,.068)}
 for(let j=0;j<8;j++){let t=j*.7854,q=group(head,.37*Math.sin(t),-.254,.31*Math.cos(t));sway(q,'z',.263,3.4,j);B(q,j%2?light:col,.032,-.269,0,.113,oct?.383:.411,.099);B(q,oct?col:trim,.083,-.562,0,oct?.153:.074,.106,.138)}
 if(oct)B(head,0xc65d76,0,-.116,.491,.088,.072,.059)
 }else if(crab){
 sides(t=>{let claw=sway(group(head,t*.51,0,.019),'z',.183,4,t);B(claw,dark,t*.125,.012,0,.192,.073,.09);B(claw,c,t*.276,.117,0,.182,.191,.174);for(let a of [-1,1])H(claw,light,t*.268+a*.086,.302,0,.083,.194,-a*.26);
 for(let j=0;j<3;j++)limb(head,dark,[.31*t,-.159,-j*.118],[t*(.54+j*.092),-.52,-j*.11],.061)});
 if(has(/蝎|虾/))for(let j=0;j<6;j++)B(head,dark,.26*Math.sin(j*.5),-.068+j*.15,-.476,.127);
 }else{
 B(head,black,0,-.39,-.106,.319,.437,.313);for(let j=0;j<3;j++)B(head,j%2?black:col,0,-.325-j*.139,-.049,.32-j*.025,.15,.299);
 wings(head,.288,-.129,-.19,has(/蝶/)?2:3);sides(t=>{limb(head,dark,[t*.147,.32,0],[t*.264,.68,0],.028);B(head,jewel,t*.264,.68,0,.071)})
 }
 }else{
 let quad=hoof||fox||lion||cat||dragon||has(/犬|貂|蜥|鳄/);
 let low=turtle||frog||seal||snake||has(/鳄|蜥|猬/);
 head.position.set(0,low?.715:quad?.995:1.023,quad||low?.31:.14);
 let torso=group(core,0,low?.375:.511,-.142);
 if(snake){for(let j=0;j<3;j++)ring(core,j===1?light:col,0,.139+j*.154,-.1,.47-j*.078,.126);head.position.y=.97}
 else{
 let trunk=form(torso,'bread',c,0,0,0,hoof?.382:peng?.49:fox?.398:.43,low?.309:hoof?.389:.455,quad||low?.611:.424);
 coat(trunk,'bib');

 if(turtle){B(torso,dark,0,.149,-.138,.584,.425,.627);for(let j=-1;j<=1;j++)B(torso,trim,j*.249,.491-Math.abs(j)*.07,-.156,.16,.113,.259)}
 if(has(/猬/))for(let j=-3;j<=3;j++)H(torso,wood,j*.133,.487-Math.abs(j)*.046,-.335,.16,.73,-j*.245);
 sides(t=>{
 if(quad||low)for(let d of [-1,1]){let z=d*.298-.108;B(core,c,t*.284,.297,z,.154,.252,.169);paws(t*.284,z+.032,hoof?dark:cream,hoof)}
 else{paws(t*.211,.104,avian?gold:cream,false);B(torso,panda?black:dark,t*.391,-.027,.011,.143,.269,.154,t*.329)}
 });
 }

 if(lion)for(let j=0;j<12;j++)B(head,j%2?dark:trim,.493*Math.cos(j*.524),.453*Math.sin(j*.524),-.122,.204,.229,.224);
 if(has(/羊/))for(let j=-3;j<=3;j++)B(torso,white,j*.142,.102-Math.abs(j)*.063,-.097,.21,.304,.353);
 if(has(/凤/)){
 for(let j=-3;j<=3;j++){
 let q=group(core,0,.23,-.359);q.rotation.z=j*.438;sway(q,'z',.097,2.19,j);
 let h=1.32-Math.abs(j)*.094;
 B(q,0xf94726,0,h*.6,-.08,.155,h*.62,.111);H(q,0xf94726,0,h*1.19,-.078,.141,h*.663,-.22);
 B(q,0xffb11d,0,h*.687,.007,.096,h*.447,.059);H(q,0xffdd60,0,h*.98,.035,.086,h*.609,-.19)
 }
 for(let j=-1;j<2;j++)H(head,0xff7021,j*.105,.563,.084,.092,.48,-j*.336)
 }else if(has(/孔雀|九尾/))tailFan(core,has(/孔雀|九尾/)?9:7,!fox);
 else if(quad||has(/浣熊|松鼠|鼠|貂/))softTail(core);
 else if(bunny)form(core,'bread',white,0,.454,-.562,.231,.218,.216);
 if(has(/鹰|凤|天马|飞马|燕|鹤|鸽|蝠|天使/)||dragon)wings(core,.315,.756,-.254,dragon||has(/蝠/)?1:0);
 let hw=fox?.521:frog?.597:.548;
 let skull=form(head,'cheeks',c,0,0,0,hw,frog?.356:fox?.45:bunny?.481:.472,.461);
 if(!frog)coat(skull,fox?'fox':owl?'owl':avian?'bird':cat?'cat':seal||has(/熊|鼠/)?'otter':'bear');

 if(has(/鳄|蜥/))B(head,c,0,-.116,.451,.344,.154,.291);
 sides(t=>{
 if(frog){B(head,c,t*.281,.228,.146,.224);B(head,white,t*.281,.254,.295,.169)}
 if(panda||has(/浣熊/))B(head,0x343044,t*.214,.02,.392,.161,.189,.055,-t*.421).rotation.y=.35*t;
 if(bunny||has(/貂/)||hoof||fox||cat||dragon||has(/蝠/)){
 let ear=group(head,t*.322,.276,-.041);ear.rotation.z=-t*.324;sway(ear,'z',.059,3,t);
 if(bunny){B(ear,c,t*.047,.25,0,.142,.401,.116,-t*.157);B(ear,0xffaaa3,t*.047,.263,.074,.079,.306,.052,-t*.157)}
 else if(hoof||has(/貂/))B(ear,c,t*.124,.081,0,.105,.235,.092,-t*.842);
 else plumedEar(ear,t);
 }else if(has(/犬/)){}
 else if(!avian&&!seal&&!low&&!snake){B(head,panda?black:dark,t*.365,.31,-.082,.177,.182,.134);B(head,rose,t*.365,.324,.024,.104,.107,.036)}
 if(has(/鹿|麒麟/))antler(head,t);
 else if(dragon||has(/牛|羊/))form(head,'horn',trim,t*.236,.311,-.019,.12,dragon?.508:.361,.092,-t*.39);
 if(cat||fox||seal)for(let j=0;j<2;j++)detail(B(head,0x715160,t*.415,-.116-j*.051,.362,.139,.006,.006,t*(.11-j*.24)));
 if(has(/虎|猫|豹/)&&!panda)B(head,dark,t*.112,.322,.324,.031,.104,.03,-t*.332);
 if(has(/海象/))H(head,ivory,t*.13,-.324,.53,.078,.424,Math.PI+t*.11)
 });
 eyes(head,frog?.437:owl||panda||has(/浣熊/)?.459:.411,frog?.251:.033,frog?.273:.211,owl?1.25:.96);
 if(dragon){
 B(head,light,0,-.106,.445,.278,.157,.232);B(head,cream,0,-.209,.465,.223,.095,.173);
 sides(t=>{B(head,dark,t*.105,-.061,.65,.032,.045,.014,t*.29);form(head,'fang',ivory,t*.149,-.199,.607,.045,.102,.042,t*.13);B(head,trim,t*.228,.173,.416,.13,.033,.046,t*.28)});
 for(let j=0;j<4;j++)H(core,trim,0,.997-j*.071,-.34-j*.154,.116,.364);
 }else if(avian){B(head,0xe78723,0,-.102,.494,has(/鸭|鹅/)?.177:.104,.068,.128);B(head,0xffbc36,0,-.071,.508,has(/鸭|鹅/)?.18:.11,.06,.135)}
 else if(frog||snake){B(head,black,0,-.042,.458,.067,.017,.013)}
 else if(!has(/鳄|蜥/))muzzle();
 else sides(t=>B(head,dark,t*.106,-.062,.711,.024));
 if(has(/独角兽/))H(head,gold,0,.49,.179,.109,.574);
 if(has(/鸡|鸭|雀|鹤|孔雀|凤/))for(let j=-1;j<=1;j++)B(head,j?trim:col,j*.083,.465,0,.073,.17,.085,-j*.517);
 if(has(/海马/)){H(head,cream,0,.47,0,.125,.455);B(head,c,0,-.083,.543,.109,.077,.192)}
 }
 // Individual silhouettes and motion. Each branch is shared by related species across worlds.
 if(fox||lion||has(/犬|浣熊/)){
  sides(t=>{
   for(let j=0;j<3;j++){
    const lock=form(head,'feather',j===2?cream:j===1?light:col,t*(.458-.026*j),-.08-j*.082,.055,.088,.166-.014*j,.1,-t*(1.14+j*.263));
    lock.rotation.y=t*.235;
   }
  });
  for(let j=-2;j<=2;j++){
   let tuft=form(core,'plume',j%2?cream:0xfffae3,j*.107,.681,.384-.017*j*j,.106,.402-.045*Math.abs(j),.094,Math.PI+j*.255);
   tuft.rotation.x=-.18
  }
 }
 if(bunny){
  sides(t=>{
   detail(B(head,cream,t*.317,-.257,.304,.043,.027,.038));
   detail(B(head,cream,t*.371,-.232,.251,.019));
  })
 }
 if(has(/熊猫/)){
  sides(t=>{B(core,black,t*.215,.161,.087,.173,.129,.22);B(core,black,t*.212,.144,.229,.166,.109,.115)});
  form(head,'leaf',0x489959,.114,.471,.064,.089,.185,.042,-1.185)
 }
 if(has(/松鼠/)){
  const acorn=group(core,0,.513,.381);acorn.rotation.z=-.3;
  form(acorn,'drop',0xbf632a,0,0,0,.16,.235,.157,Math.PI);
  B(acorn,0x754122,0,.093,0,.18,.089,.18);
  form(acorn,'plume',wood,0,.139,0,.023,.094,.024);
  sides(t=>B(core,c,t*.195,.492,.407,.114,.093,.123));
  for(let j=0;j<3;j++)detail(B(acorn,0xffc36d,-.055+.05*j,.095,.164,.019,.027,.012))
 }
 if(has(/鹿|马|独角兽|麒麟/)){
  const horse=has(/马|独角兽/);
  if(horse)for(let j=0;j<6;j++){
   const locks=form(head,'feather',j%2?dark:trim,.045,.338-.075*j,-.259-.025*j,.154,.348,.124,Math.PI-.23);
   locks.rotation.x=-.92
  }
  if(!horse)sides(t=>{
   for(let j=0;j<5;j++)detail(B(core,cream,t*(.331-.014*(j%2)),.596+.107*(j%2),-.46+j*.102,.049,.047,.058))
  });
  sides(t=>{
   form(head,'petal',0xffb290,t*.469,.396,.024,.071,.142,.036,-t*1.17);
   detail(B(head,ivory,t*.366,-.107,.315,.026))
  });
 }
 if(has(/牛/)){
  sides(t=>{
   let flap=form(head,'petal',t===1?dark:c,.478*t,.21,.01,.122,.238,.089,-t*1.894);flap.rotation.x=.32;
   detail(form(head,'petal',0xffada2,.496*t,.199,.078,.071,.168,.037,-t*1.894))
  });
  B(core,dark,.332,.568,-.253,.083,.139,.172);
  B(core,dark,-.316,.603,-.414,.083,.093,.117);
 }
 if(has(/羊/)){
  for(let i=0;i<9;i++){
   const phi=i*2.39996;
   B(head,i%3?white:light,.326*Math.sin(phi),.302+.1*Math.sin(phi*2),.296*Math.cos(phi),.15,.172,.135)
  }
 }
 if(has(/犬/)){
  sides(t=>{
   let l=group(head,t*.433,.193,-.034);
   form(l,'petal',dark,.042*t,-.157,0,.172,.361,.139,Math.PI+t*.254);
   detail(form(l,'petal',light,.033*t,-.178,.078,.116,.236,.078,Math.PI+t*.254));
   sway(l,'x',.134,3.91,t)
  })
 }
 if(avian){
  sides(t=>{
   const winglet=group(core,t*.357,.547,-.026);sway(winglet,'z',t*.125,4,t);
   for(let j=0;j<3;j++){
    let quill=form(winglet,'feather',peng?0x25395f:j===0?col:j===1?light:trim,t*(.092-.014*j),-.072+j*.049,-.09*j,.118,.284-j*.022,.124,Math.PI+t*(.5+.094*j));
    quill.rotation.x=.61
   }
  });
  if(!peng&&!has(/孔雀|凤/)){
   for(let j=-1;j<=1;j++){
    let quill=form(core,'feather',j===0?trim:light,.112*j,.48,-.547,.114,j?.35:.445,.088,-j*.41);
    quill.rotation.x=-.887
   }
  }
 }
 if(dragon){
  sides(t=>{
   for(let j=0;j<3;j++)form(head,'feather',j===0?trim:j===1?light:c,t*(.452-.02*j),.057-j*.115,-.11,.086,.251-j*.032,.079,-t*(.81+.36*j)).rotation.x=-.59;
   for(let j=0;j<4;j++)detail(B(core,j%2?light:trim,.409*t,.537+.086*(j%2),-.241+.087*j,.024,.057,.06))
  });
  for(let j=0;j<3;j++)B(core,j%2?light:cream,0,.295+j*.092,.4,.182+j*.017,.064,.062)
 }

 // Each habitat has its own details, in addition to the anatomy.
 if(has(/三叉戟/)){limb(head,gold,[.71,-.5,.29],[.71,.62,.29],.033);limb(head,gold,[.566,.384,.29],[.854,.384,.29],.03);for(let j=-1;j<=1;j++)H(head,gold,.71+j*.144,.547,.29,.067,j?.366:.571)}
 if(has(/虎|闪光豹/))sides(t=>{for(let j=0;j<3;j++)B(core,dark,t*.397,.617,-.36+j*.172,.046,.166,.048,t*.21)});
 if(has(/浣熊|熊猫/)){sides(t=>B(head,black,t*.34,.203,.337,.105,.047,.061,t*.4))}
 if(has(/海马/)){for(let j=0;j<9;j++){let a=j*.53;B(core,col,.39+.203*Math.sin(a),.345+.215*Math.cos(a),-.213,.116-j*.007)}}
 if(has(/海豹|海象/))sides(t=>B(core,dark,t*.465,.203,-.052,.254,.092,.257,.23*t));
 if(has(/甲虫/)){H(head,dark,0,.527,0,.159,.581);B(head,dark,0,.4,.201,.107,.081,.308)}
 if(has(/小丑鱼/))sides(t=>B(head,0xff9426,t*.50,.069,.076,.164,.34,.16));
 if(w>=10){
 let hat=crest(head,w,0,.414,.114,.362+.026*r,s);
 hat.rotation.z=.061*(s%5-2);
 if(r===4)for(let side of [-1,1]){
 let fan=group(head,.394*side,.328,-.199);sway(fan,'z',.115,3,side);
 for(let j=0;j<3;j++)gem(fan,j===1?gold:tones[w-10][(s+j)%5],side*(.052+j*.101),.047+j*.102,0,.086).rotation.z=-side*.65
 }
}
if(w===0&&s%2===0)leaves(head,0,.437,.051);
 if(w===1)for(let j=-1;j<=1;j++)B(head,white,j*.109,.442-j*j*.05,.103,.113);
 if(w===2){for(let j=-1;j<=1;j++)gem(head,0xacfaff,j*.111,.445+(j===0?.084:0),.135,.085)}
 if(w===3)for(let j=-1;j<=1;j++)H(head,j?0xff5e19:gold,.125*j,.502,.048,.102,j?.281:.48,-.35*j);
 if(w===4){let q=ring(head,0xffdb76,0,.524,0,.496,.023);q.rotation.z=.285;B(head,ivory,.485,.605,0,.063)}
 if(w===5){for(let j=-2;j<=2;j++)H(head,gold,j*.099,.462,.11,.071,.251,-j*.334);gem(head,0x3edcca,0,.39,.281,.078)}
 if(w===6)flower(head,-.312,.315,.265,.84);
 if(w===7)sides(t=>{for(let j=0;j<3;j++)B(head,0xfff7bf,t*(.32+j*.046),.157+j*.027,.325-j*.046,.023)});
 if(w===8)sides(t=>{let v=group(head,t*.431,.091,-.063);v.rotation.z=-t*.596;box(v,gold,0,.159,0,.095,.284,.085);H(v,gold,t*.05,.374,0,.105,.321)});
 if(w===9){for(let j=-2;j<=2;j++)gem(head,j%2?0x93ffe8:0xc1b2ff,j*.111,.525-.025*j*j,.072,.076)}
 if(r===4){let q=ring(head,gold,0,.885,0,.363,.027);sway(q,'x',.14,2);for(let j=-1;j<=1;j++)gem(head,gold,j*.162,.883,.326,.046)}

 if(marine){
 sides(t=>{for(let j=0;j<3;j++){let a=.55+j*.23;B(head,j===0?trim:cream,t*.645*Math.cos(a),.098,-.145+.80*Math.sin(a),.043,.068,.043,.26*t)}})
 }else if(jelly||bug||crab){
 sides(t=>{for(let j=0;j<3;j++)gem(head,j===1?gold:light,t*(.046+.074*j),.284-.021*j,.34-.009*j*j,.032)})
 }else{
 B(head,dark,0,-.377,.206,.347,.065,.266);
 sides(t=>{for(let j=1;j<=3;j++)B(head,j===2?jewel:gold,t*.088*j,-.38,.409-.012*j*j,.023)});
 B(head,gold,0,-.414,.421,.092,.108,.039);gem(head,jewel,0,-.41,.46,.065);
 if(cat||fox||bunny||lion) sides(t=>{
 for(let j=0;j<2;j++)limb(head,cream,[t*.24,-.149,.383],[t*(.544-.02*j),-.123-.075*j,.341],.008)
 });
 if(dragon||snake||turtle)for(let j=0;j<3;j++)gem(head,j===1?jewel:light,0,.173+.075*j,.43-.042*j,.047);
 else if(avian) sides(t=>{for(let j=0;j<3;j++)B(head,j%2?light:trim,t*(.36+.058*j),-.085+.06*j,.298-.057*j,.06,.118,.033,-t*1.04)});
 else if(!frog&&!seal)for(let j=-1;j<=1;j++)B(head,j?light:trim,.074*j,.345+.021*j*j,.288-.018*j*j,.054,.101,.044,.34*j).rotation.x=-.72;
 }

 core.updateWorldMatrix(true,true); // Normalize in model space, independent of the parent location.
 let inv=o.matrixWorld.clone().invert(),bounds=new T.Box3();core.traverse(m=>{if(m.isMesh){if(!m.geometry.boundingBox)m.geometry.computeBoundingBox();bounds.union(m.geometry.boundingBox.clone().applyMatrix4(new T.Matrix4().multiplyMatrices(inv,m.matrixWorld)))}})
 let dims=bounds.getSize(new V()),k=Math.min(1.79/dims.y,1.91/dims.x,2.35/dims.z);core.scale.setScalar(k);core.position.y=-bounds.min.y*k;
 const glow=enchantModel(core,o,kinds[id]);o.userData.pose=t=>{if(glow)glow(t);head.rotation.y=Math.sin(t*1.27)*.14;head.rotation.z=.046*Math.sin(t*2.03);let b=(t+id*.379)%3.49;for(let eye of blink)eye.scale.y=b<.131?Math.max(.055,Math.abs(1-b/.0655)):1;for(let [m,axis,base,a,h,phase] of motion)m.rotation[axis]=base+a*Math.sin(t*h+phase);core.position.y=-bounds.min.y*k+(marine||jelly||bug?.112:.027)*(1+Math.sin(t*3))};
 return o
}





































let seed=914;function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}
const home=group(scene),sky=group(scene),flight=group(scene),tags=[];
function tag(parent,x,y,z,html,cl=''){let el=document.createElement('div');el.className='tag '+cl;el.innerHTML=html;$('labels').append(el);tags.push([group(parent,x,y,z),el]);return el}
function cloud(p,x,y,z,s){let o=group(p,x,y,z);for(let a=-2;a<=2;a++)ball(o,0xfffdf6,a*.91,Math.abs(a)*-.21,rand()*.6,1.14,1.2-Math.abs(a)*.23,1.06);o.scale.setScalar(s);return o}
for(let i=0;i<24;i++)cloud(sky,(rand()-.5)*64,-5+rand()*12,-10-rand()*28,.8+rand()*1.7)
const groves=[];
const bark=surface(512,(c,s)=>{
 c.fillStyle='#a05932';c.fillRect(0,0,s,s);
 for(let j=0;j<140;j++){let x=rand()*s,y=rand()*s;c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x+25,y-70,x-26,y-96,x+6,y-234);c.lineWidth=1+rand()*7;c.strokeStyle=j%3?'#5c291945':'#ffcd755c';c.stroke()}
 for(let j=0;j<9;j++){let x=rand()*s,y=rand()*s;for(let k=1;k<=3;k++){c.beginPath();c.ellipse(x,y,k*4,k*10,.1,0,6.29);c.strokeStyle='#482c2366';c.lineWidth=2;c.stroke()}}
});
const trunkMat=new T.MeshStandardMaterial({map:bark,roughness:.92});
function tree(p,x,y,z,s,kind='pine'){
 const o=group(p,x,y,z),top=group(o,0,.65,0);groves.push(top);o.scale.setScalar(s);
 let branches=[],leaves=[],extras=[];
 const trunk=(a,b,r)=>{let d=new V(...b).sub(new V(...a));let m=cyl(o,wood,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,r,d.length(),12,.62);m.quaternion.setFromUnitVectors(new V(0,1,0),d.normalize());m.material=trunkMat};
 trunk([0,-.03,0],[0,2.56,0],.235);
 for(let j=0;j<7;j++){let u=j*.897;trunk([0,.28,0],[.487*Math.cos(u),.011,.487*Math.sin(u)],.121)}
 let pink=kind==='sakura',pine=kind==='pine',pal=pink?[0xbf4676,0xf0789e,0xff9fb5,0xffbfd0,0xffdfde]:pine?[0x14594b,0x18705c,0x268362,0x47ac66,0x86cb60]:[0x237345,0x339149,0x6bc344,0x97d64d,0xc2e961];
 function part(list,c,x,y,z,w,h,d,pitch,turn,roll){let q=new T.Quaternion().setFromEuler(new T.Euler(pitch,turn,roll,'YXZ'));list.push([c,new T.Matrix4().compose(new V(x,y,z),q,new V(w,h,d))])}
 if(pine){
 for(let k=0;k<5;k++){
 let radius=1.22-k*.19,base=.13+k*.485;
 let main=cyl(top,pal[Math.min(4,k+1)],0,base+.55,0,radius*.81,1.27,14,.055);
 for(let j=0;j<11;j++){
 let a=j*6.283/11+k*1.43,cs=Math.cos(a),sn=Math.sin(a),r=radius*(.85+.15*rand());
 let ht=base+.095*rand();if(!(j%3)&&k<3)trunk([0,ht+1.13,0],[r*.83*sn,ht+.65,r*.83*cs],.068);
 for(let m=0;m<3;m++){let rr=r*(.54+.15*m);part(branches,pal[Math.min(4,k+(m===2?1:0)+(j%3===0?1:0))],rr*sn,ht+.35-.117*m,rr*cs,r*.28,.18,r*.398,.4,a,0)}
 for(let m=-2;m<3;m++){let b=a+m*.1,rr=r*(.89+rand()*.19);part(leaves,pal[Math.min(4,k+1+(j+m)%2)],rr*Math.sin(b),ht+.078+rand()*.14,rr*Math.cos(b),.075,.078,.202,.43+rand()*.2,b,0)}
 if(j%4===1&&k<3){for(let m=0;m<3;m++)part(extras,[0x6a301c,0x915030,0xbc7140][m],.79*r*sn,ht-.08+m*.069,.79*r*cs,.074+m*.013,.082,.074+m*.013,0,a,.2)}
 }}
 }else for(let j=0;j<9;j++){
 let a=j*2.4,r=j===8?0:.68+.17*rand(),xx=r*Math.sin(a),zz=r*Math.cos(a),yy=j===8?2.38:1.21+.81*rand();trunk([0,1.05,0],[xx,yy+.65,zz],.104);
 part(branches,pal[1+j%3],xx,yy,zz,.81,.72,.84,0,a,0);
 for(let k=0;k<52;k++){let ang=k*2.4,h=rand()*2-1,d=Math.sqrt(1-h*h),x1=xx+.72*Math.sin(ang)*d,z1=zz+.72*Math.cos(ang)*d,y1=yy+h*.65;
 part(leaves,pal[Math.max(0,Math.min(4,Math.floor(2.3+h*1.6+rand())))],x1,y1,z1,.193,.154,.272,h,ang,rand());if(k%9===0)part(extras,pink?ivory:0xff5939,x1,y1-.117,z1,.113,.112,.11,0,0,0)}
 }
 function instances(list,geo){let m=new T.InstancedMesh(geo,new T.MeshStandardMaterial({roughness:.78}),list.length);list.forEach(([c,t],i)=>{m.setMatrixAt(i,t);m.setColorAt(i,new T.Color(c))});top.add(m)}
 instances(branches,new T.IcosahedronGeometry(1,1));instances(leaves,new T.IcosahedronGeometry(1,0));instances(extras,new T.SphereGeometry(1,10,7));
 return o
}

function island(p,x,y,z,s,c=0x8edb64){let o=group(p,x,y,z);cyl(o,0x935346,0,-1.25,0,.68,2.06,12,2.58);cyl(o,c,0,-.2,0,2.64,.47,12,.98);o.scale.setScalar(s);return o}
for(let a of [-1,1]){let o=island(sky,a*12,0,-10,1.16);tree(o,0,0,0,1.3);tree(o,a,0,1,.7);cloud(sky,a*12,-2,-9,1.1);cloud(sky,a*10,-3,3,1.6)}
cyl(home,0xad6044,0,-1.64,0,6.3,2.45,48,1.36);cyl(home,0xf5b678,0,-.62,0,8.54,.56);cyl(home,0x7ed250,0,-.245,0,8.66,.43);cyl(home,0x8cd854,0,-.04,0,8.57,.08);

for(let a of [-1,1]){tree(home,a*5.78,0,-3.5,1.25);tree(home,a*6.76,0,-1.84,1.08,a<0?'sakura':'fruit');tree(home,a*6.74,0,3.9,.93,a<0?'fruit':'pine');for(let i=0;i<6;i++){let x=a*(5.4+i*.36);ball(home,i%2?0x48bb6d:0x299960,x,.3,-2+rand()*1.4,.64,.77,.64)}}
const house=group(home,0,0,-5.12);
box(house,0xffdfa0,0,1.46,0,7.8,2.92,3.2);box(house,wood,0,.24,0,8,.48,3.34);
for(let a of [-1,1]){box(house,wood,a*3.78,1.5,1.62,.23,3,.26);box(house,0x904936,a*2.47,1.61,1.64,1.5,1.55,.18);box(house,0x80ddeb,a*2.47,1.61,1.76,1.22,1.3,.12);box(house,ivory,a*2.47,1.61,1.84,.09,1.34,.1);box(house,ivory,a*2.47,1.61,1.84,1.27,.1,.1);box(house,wood,a*2.47,.88,1.81,1.68,.16,.39)}
box(house,wood,0,1.15,1.7,1.85,2.3,.26);box(house,0x27877e,0,1.06,1.85,1.51,2.12,.12);ball(house,gold,.48,1.08,1.99,.098);
for(let a of [-1,1])for(let i=0;i<5;i++){let q=box(house,0xb23329,0,4.45-i*.36,a*(.22+i*.47),8.7,.26,.73);q.rotation.x=a*.63;
for(let j=-6;j<=6;j++){let tile=box(house,[0xee543d,0xe74736,0xf75b42,0xff6c43][(j+8+3*i)%4],j*.671,4.583-i*.36,a*(.31+i*.47),.665,.192,.746);tile.rotation.x=a*.63}}
box(house,0xaa4837,0,4.62,0,8.84,.25,.34);box(house,wood,2.7,4.19,-.6,.77,1.83,.75);box(house,ivory,2.7,5.11,-.6,.89,.23,.89);
ball(house,ivory,0,3.64,1.79,.64,.77,.27);ball(house,gold,0,3.6,2.02,.34,.34,.12);
const yard=group(home,0,.014,-1.53),animals=group(yard);let lineup='-',petModels=[];
box(yard,0x83d873,0,.019,0,10.64,.03,3.52);
for(let side of [-1,1]){
 for(let j=0;j<=10;j++){let x=(j-5)*1.065;if(side===1&&Math.abs(j-5)<=1)continue;box(yard,ivory,x,.238,side*1.79,.127,.476,.131);hornPost(x,side*1.79)}
 for(let j=-1;j<=1;j++){box(yard,ivory,5.325*side,.237,j*.89,.135,.474,.14);hornPost(5.325*side,j*.89)}
 for(let y of [.149,.349]){for(let k of [-1,1])box(yard,0xbb7645,k*3.195,y,side*1.79,4.26,.078,.089);box(yard,0xdb914d,side*5.325,y,0,.09,.104,3.59)}
}
function hornPost(x,z){cyl(yard,0xf5c379,x,.515,z,.113,.128,4,0).rotation.y=Math.PI/4}
const yardTag=tag(yard,0,1.71,-1.72,'宠物院子');
function populate(){let str=g.yard.join(',');if(str===lineup)return;lineup=str;retireCrowd();animals.clear();petModels=[];let count=g.yard.length,rows=Math.max(1,Math.ceil(count/10)),size=[0,.74,.69,.58,.49,.415][rows];
raiseGarden(rows);for(let j=0;j<count;j++){let row=Math.floor(j/10),n=Math.min(10,count-row*10),x=(j%10-(n-1)/2)*Math.min(1.54,10.12/n),z=((rows-1)/2-row)*3.23/rows;
let id=g.yard[j],index=petPool.findIndex(q=>q.id===id),same=index<0?null:petPool.splice(index,1)[0],o=same?same.o:group(animals),model=same?same.model:pet(o,id);if(same)animals.add(o);o.position.set(x,.047+terraceHeight(row,rows),z);model.scale.setScalar(size);const shadow=same?same.shadow:grounded(o,0,.004,0,1,1);shadow.scale.set(size*.9,size*.73,1);petModels.push({id,o,model,x,z,rows,shadow})}fillCrowd()}


function pad(x,c){let p=group(home,x,0,2.51);cyl(p,ink,0,.1,0,1.72,.19);cyl(p,c,0,.22,0,1.66,.13);ring(p,ivory,0,.297,0,1.46,.041);return p}
let gym=pad(-4.27,mint),shop=pad(4.27,gold);
let bar=group(gym,0,.65,0);box(bar,ivory,0,0,0,1.97,.15,.15);for(let a of [-1,1])for(let j=0;j<2;j++)cyl(bar,ink,a*(.69+j*.22),0,0,.4-j*.1,.18,12).rotation.z=1.57;
for(let j=0;j<4;j++)cyl(shop,j%2?0xffad19:0xffdc49,0,.39+.15*j,0,.53,.14,24);
let coin=group(shop,0,1.53,0);cyl(coin,0xff9614,0,0,0,.56,.17,32).rotation.x=1.57;for(let a of [-1,1]){cyl(coin,0xffe455,0,0,a*.1,.47,.05,32).rotation.x=1.57;box(coin,0xff9e16,0,0,a*.14,.16,.55,.05)}
let gymTag=tag(gym,0,1.33,-.5,'免费训练'),shopTag=tag(shop,0,2.32,-.5,'升级哑铃');
cyl(home,0xffe3a0,0,.025,3.54,1.88,.05);ring(home,ivory,0,.065,3.54,1.68,.073);
const player=group(home,0,.07,6.72),body=group(player);shade(player,0,.01,0,.65);
for(let a of [-1,1]){ball(body,ink,.24*a,.184,0,.205,.2,.27);ball(body,gold,.469*a,.68,0,.165,.32,.19)}
ball(body,0x28809b,0,.63,0,.49,.52,.4);box(body,wood,0,.69,-.38,.71,.75,.28);ball(body,0xff532f,0,1,0,.57,.15,.54);ball(body,gold,0,1.47,0,.666,.637,.589);ball(body,ivory,0,1.446,.29,.589,.467,.395);face(body,1.47,.66,1.26);ball(body,0xff8726,0,1.34,.69,.127,.079,.093);ball(body,0xff532f,0,2.11,0,.119,.212,.14);
const egg=group(flight),shell=ball(egg,hue[0],0,0,0,.91,1.18,.91);
// Art direction: a tiny alpine garden in the clouds.
const eggNames=['苜蓿花冠','绵云糖霜','霜蓝结晶','岩心烈焰','星轨月影','鎏金日轮','落樱花雨','珊瑚珍珠','雷鸣机芯','极光天羽'];
const schemes=[['#d5ef79','#249a5a','#ffef89'],['#fff1e8','#989aff','#ff9fca'],['#cfffff','#3184e2','#edffff'],['#572841','#1e132a','#ff7224'],['#6260ca','#161636','#ffe89b'],['#fff291','#e07a18','#fff7bd'],['#ffe4eb','#ed518c','#fff6e4'],['#69fede','#135db4','#ffa2ad'],['#819ee4','#2b2d62','#ffef5b'],['#cbffea','#5544bf','#8effee']];
eggNames.push(...["夜光菌伞", "琥珀沙漏", "齿轮怀表", "翠玉竹节", "草莓甜筒", "罗盘秘宝", "蝙蝠月冕", "流彩乐章", "星轨望远镜", "龙皇宝印", "蜂巢金露", "青莲宝座", "四叶风轮", "沧海明灯", "红枫羽扇", "祖母绿晶", "冬夜松铃", "如意宫灯", "晴空螺旋", "黑曜圣眼", "夏日柠片", "流光雨伞", "荣耀双刃", "蝶翼幽兰", "冰山船锚", "蒸汽烟囱", "魂焰提灯", "云纹墨笔", "七色虹桥", "十二时轮", "荆棘蔷薇", "冶星铁砧", "王棋冠冕", "星芽温室", "圣泉月杯", "光子天线", "赤星圆环", "次元裂隙", "初始魔方", "万象星冠"]);
schemes.push(...[["#95ffe1", "#254191", "#d8ff79"], ["#ffe587", "#c25b2f", "#7cffea"], ["#ffd6a3", "#633956", "#70fbff"], ["#cbff84", "#167764", "#fff1ac"], ["#ffd2df", "#da4282", "#fffff0"], ["#83eeff", "#11458c", "#ffc650"], ["#c897ff", "#35204f", "#ffa846"], ["#90f6ff", "#7b32ca", "#ffee72"], ["#b2d4ff", "#282456", "#fff1ae"], ["#fff2a8", "#b82135", "#62fff3"], ["#ffc535", "#91401a", "#fffff0"], ["#6ee4ba", "#115975", "#ffc6ed"], ["#c9ed6d", "#328647", "#fff1b5"], ["#f86964", "#393373", "#fffdc7"], ["#ff732f", "#952a34", "#ffed68"], ["#20db99", "#085365", "#e0ffad"], ["#cce7ff", "#5769a8", "#ffe568"], ["#e64134", "#642247", "#ffdb6d"], ["#61afff", "#30548c", "#fff3bd"], ["#645587", "#260e39", "#ff925e"], ["#ffee38", "#d79810", "#9bffab"], ["#9086ec", "#373976", "#7dffeb"], ["#e58438", "#622c27", "#87efff"], ["#dc90e5", "#633194", "#e2ff70"], ["#7aefe6", "#164464", "#ffffff"], ["#f98b46", "#5f3429", "#a5faff"], ["#88eab9", "#2b265c", "#f8bfff"], ["#f2efdb", "#27485c", "#d83f39"], ["#fa9fd4", "#6959c7", "#ffff84"], ["#a682ec", "#362654", "#ffdc79"], ["#fb5883", "#7a1d4e", "#fff294"], ["#ffaf1a", "#86272c", "#fff18e"], ["#f3f3ff", "#352946", "#ffc658"], ["#b6eb5c", "#235648", "#ffe682"], ["#a2dbff", "#494097", "#fff5a4"], ["#ff56cb", "#282568", "#43ffff"], ["#f9775d", "#942b47", "#ffefa6"], ["#8450f2", "#24103e", "#24ffda"], ["#f6e3ae", "#297da0", "#71ffe6"], ["#ffd649", "#762c96", "#fffcd9"]]);
function paintEgg(w){
 let [a,b,c]=schemes[w];
 let map=surface(w<20?1024:512,(q,s)=>{if(s===512){q.scale(.5,.5);s=1024}
 let fill=q.createLinearGradient(0,0,0,s);fill.addColorStop(0,b);fill.addColorStop(.41,a);fill.addColorStop(.61,a);fill.addColorStop(1,b);q.fillStyle=fill;q.fillRect(0,0,s,s);
 for(let i=0;i<1350;i++){q.fillStyle=i%2?'#fffcdb23':'#4213540e';q.beginPath();q.arc(rand()*s,rand()*s,rand()*2.1,0,7);q.fill()}
 for(let j=0;j<12;j++)for(let i=0;i<18;i++){
 let x=(i+(j%2)*.5)*s/18,y=j*85+41;
 if(y>378&&y<610&&x>160&&x<360)continue;
 q.save();q.translate(x,y);q.strokeStyle=c;q.fillStyle=c;q.lineWidth=4;q.globalAlpha=.85;
 if(w>=20){
 let count=3+(w-20)%10;
 q.rotate((w-20)*.31);q.beginPath();
 for(let k=0;k<count*2;k++){let r=k%2?6+Math.floor((w-20)/10)*5:23;q.lineTo(r*Math.sin(k*Math.PI/count),r*Math.cos(k*Math.PI/count))}q.closePath();
 if(w<30)q.fill();else{q.stroke();if(w>=40){q.beginPath();q.arc(0,0,7,0,Math.PI*2);q.fill()}}
 }else if(w>=10){
 const k=w-10;q.rotate((j%2?1:-1)*.12);
 if(k===0){q.beginPath();q.arc(0,0,18,Math.PI,2*Math.PI);q.fill();q.fillRect(-4,0,8,14)}
 if(k===1||k===9){q.beginPath();q.moveTo(-18,-21);q.lineTo(18,-21);q.lineTo(k===1?-18:0,21);q.lineTo(k===1?18:-18,k===1?21:-21);q.closePath();q.stroke()}
 if(k===2||k===5||k===8){q.beginPath();q.arc(0,0,12,0,7);q.stroke();for(let n=0;n<k+2;n++){q.rotate(6.283/(k+2));q.fillRect(-2,13,4,9)}}
 if(k===3){for(let t of [-1,1]){q.beginPath();q.ellipse(t*8,0,5,19,t*.53,0,7);q.fill()}}
 if(k===4){q.beginPath();q.arc(0,0,13,0,7);q.fill();q.fillRect(-21,-6,42,12)}
 if(k===6){q.beginPath();q.arc(0,0,19,.73,5.54);q.arc(9,0,15,5.04,1.24,true);q.fill()}
 if(k===7){q.beginPath();q.arc(-5,8,8,0,7);q.fill();q.fillRect(0,-19,4,26);q.fillRect(0,-19,13,5)}
 }else if(w===3){q.beginPath();q.moveTo(-30,-47);q.lineTo(-8,-14);q.lineTo(-16,9);q.lineTo(27,47);q.stroke();q.strokeStyle='#ffee72';q.lineWidth=1.3;q.stroke()}
 else if(w===7||w===1){q.beginPath();q.ellipse(0,0,28,33,0,0,Math.PI);q.stroke()}
 else if(w===8){q.beginPath();q.moveTo(9,-22);q.lineTo(-12,4);q.lineTo(-1,4);q.lineTo(-9,28);q.lineTo(13,-3);q.lineTo(1,-3);q.closePath();q.fill()}
 else if(w===0||w===6){for(let p=0;p<5;p++){q.rotate(Math.PI*.4);q.beginPath();q.ellipse(0,-14,4,11,0,0,7);q.fill()}}
 else if(w===2){for(let p=0;p<6;p++){q.rotate(Math.PI/3);q.beginPath();q.moveTo(0,0);q.lineTo(0,-23);q.lineTo(-6,-15);q.stroke()}}
 else{q.beginPath();for(let k=0;k<8;k++){let r=k%2?4:17;q.lineTo(r*Math.sin(k*.7854),r*1.51*Math.cos(k*.7854))}q.closePath();q.fill()}
 q.restore()
 }
 for(let j of [276,723,743]){q.beginPath();for(let i=0;i<=s;i++)q.lineTo(i,j+16*Math.cos(i*Math.PI*24/s));q.strokeStyle=c;q.lineWidth=j===723?11:4;q.stroke()}
 enamel(q,w,a,b,c);
 });
 return new T.MeshStandardMaterial({map,roughness:w===2?.17:.32,metalness:.085,bumpMap:map,bumpScale:.012})
}
const eggPaint=[];
function ornament(root,i){
 const a=group(root),accent=parseInt(schemes[i][2].slice(1),16);
 const gem=(x,y,z,k,c)=>mesh(a,'oct',()=>new T.OctahedronGeometry(),c,x,y,z,k,k*1.44,k);
 function flower(x,y,z,k,c){for(let j=0;j<5;j++){let u=j*1.257;ball(a,c,x+.12*k*Math.sin(u),y+.12*k*Math.cos(u),z,.089*k,.143*k,.067*k).rotation.z=-u}ball(a,gold,x,y,z+.055,.078*k)}
 for(let t of [-1,1]){
 if(i===0){for(let j=0;j<3;j++)ball(a,[0x329456,0x65c244,0xafdc46][j],t*(.2+j*.17),1.17-.14*j,.03,.115,.344,.098).rotation.z=-t*(.61+j*.31);flower(.39*t,.843,.434,.88,ivory)}
 if(i===1){for(let j=0;j<4;j++)ball(a,j%2?0xffedfc:0xffffff,t*j*.186,1.16-j*j*.024,.06,.231-j*.019);ball(a,ivory,t*.701,.74,.16,.168)}
 if(i===2||i===9){for(let j=1;j<4;j++)gem(t*.195*j,1.36-j*.117,.011,.254-j*.022,i===9?[0xee87fd,0x9aedff,0xcfa8ff,0x8fffee][j]:j%2?0x65c5ff:0xaeffff).rotation.z=-t*j*.21}
 if(i===3||i===8){for(let j=0;j<3;j++){let m=cyl(a,j===1?accent:0x393057,t*(.48+.106*j),.808+.184*j,0,.22-j*.047,.37,6,.56);m.rotation.z=-t*.49}gem(t*.724,1.41,0,.126,accent)}
 if(i===4){for(let j=0;j<3;j++)gem(t*(.57+.19*j),.9+.125*Math.cos(j*2),.01,.089,ivory)}
 if(i===5){for(let j=0;j<4;j++)cyl(a,j%2?gold:0xff9635,t*(.129+j*.212),1.23-.063*j*j,.08,.151,.63,5,.01).rotation.z=-t*(j+.4)*.35}
 if(i===6){for(let j=0;j<3;j++)flower(t*(.155+j*.21),1.153-j*.115,.38,j===0?1.1:.82,j===1?ivory:0xff7093)}
 if(i===7){for(let j=0;j<3;j++){ball(a,0xff8279,t*(.468+j*.137),1.008-.095*j,.04,.086,.376-j*.046,.087).rotation.z=-t*(j+.1)*.49;ball(a,ivory,t*(.473+j*.192),1.31-j*.148,.03,.073)}}
 for(let j=0;j<4;j++)ball(a,accent,t*(.41+.075*j),-.202+j*.048,.815-.055*j,.026)
 }
 if(i>=10)crest(a,i,0,1.061,.058,.896);
 if(i===4){let m=ring(a,gold,0,1.02,0,.89,.037);m.rotation.z=.26;ball(a,0xff9b48,.815,1.238,0,.12);ball(a,ivory,0,1.342,0,.23)}
 if(i===7)ball(a,ivory,0,1.13,.205,.226);
 if(i===8)for(let j=0;j<9;j++){let t=j*6.283/9;box(a,gold,.497*Math.sin(t),1.092,.497*Math.cos(t),.158,.216,.145).rotation.y=t}
 if(i===2||i===9||i===3)gem(0,1.295,0,.23,accent);
 if(i===9)for(let t of [-1,1])for(let j=0;j<4;j++)ball(a,j%2?0xb3fafa:ivory,t*(.69+j*.073),.53+.12*j,0,.12,.359,.069).rotation.z=-t*.63;
 for(let j=0;j<26;j++){let t=j*6.283/26;ball(a,j%2?gold:accent,Math.sin(t)*.882,-.536+.027*Math.cos(6*t),Math.cos(t)*.882,.052)}
 return a
}

shell.geometry=shell.geometry.clone();
const verts=shell.geometry.attributes.position;
for(let j=0;j<verts.count;j++){let y=verts.getY(j),s=1-y*.135;verts.setXYZ(j,verts.getX(j)*s,y,verts.getZ(j)*s)}
shell.geometry.computeVertexNormals();
const wingStyles=[1,0,2,3,0,3,1,4,3,2, 1,3,3,1,0,4,2,0,3,2, 0,1,1,4,1,2,1,0,3,2, 4,4,3,1,4,3,2,0,0,3, 1,3,3,1,4,3,0,2,3,0];
function enamel(q,w,a,b,c){
 // The sphere's forward meridian is a quarter turn from the UV seam.
 q.save();q.translate(256,525);
 const path=new Path2D();
 path.moveTo(0,-96);
 path.bezierCurveTo(-39,-163,-107,-126,-126,-44);
 path.bezierCurveTo(-147,65,-78,104,0,112);
 path.bezierCurveTo(78,104,147,65,126,-44);
 path.bezierCurveTo(107,-126,39,-163,0,-96);
 path.closePath();
 q.shadowColor='#39143d55';q.shadowBlur=14;q.shadowOffsetY=5;q.lineWidth=12;
 q.strokeStyle='#65363888';q.stroke(path);q.shadowColor='transparent';
 const rim=q.createLinearGradient(-128,0,128,0);
 for(let [x,color] of [[0,'#bc6c2d'],[.2,'#fff6af'],[.4,'#ffbb56'],[.71,'#ffe493'],[1,'#bd7220']])rim.addColorStop(x,color);
 q.lineWidth=8;q.strokeStyle=rim;q.stroke(path);
 const face=q.createRadialGradient(0,-53,24,0,-14,159);
 face.addColorStop(0,'#fffef2');face.addColorStop(.65,'#fff0cc');face.addColorStop(1,'#efbe89');
 q.fillStyle=face;q.fill(path);
 q.fillStyle=a+'33';q.fill(path);
 q.setLineDash([5,5]);q.lineWidth=1.3;q.strokeStyle='#ae5d3788';q.scale(.931,.934);q.stroke(path);
 q.restore();
 q.save();
 for(let y of [314,685]){
  for(let offset of [-5,0,5]){
   q.beginPath();
   for(let i=0;i<=1024;i+=2){
    const rise=Math.sin(i/1024*24*Math.PI);
    q.lineTo(i,y+offset+rise*rise*19)
   }
   q.lineWidth=offset?3:5;q.strokeStyle=offset<0?'#fff7ca':offset>0?'#a0582388':'#f8ae42';q.stroke()
  }
 }
 for(let j=0;j<12;j++){
  let x=1024*(j+.5)/12;
  q.save();q.translate(x,361);q.scale(.65,1);q.fillStyle='#54245440';q.beginPath();q.arc(0,3,14,0,Math.PI*2);q.fill();
  q.fillStyle=c;q.beginPath();q.arc(0,0,11,0,Math.PI*2);q.fill();q.fillStyle='#ffffee';q.beginPath();q.arc(-3,-4,3,0,Math.PI*2);q.fill();q.restore()
 }
 q.restore()
}
const wingCache=new Map();
function eggWing(i,t){
 let type=wingStyles[i],key=i*2+(t+1)/2;
 if(wingCache.has(key))return wingCache.get(key);
 const [primary,base,accent]=schemes[i].map(s=>parseInt(s.slice(1),16));
 let p=new T.Group();
 if(type===0){
  for(let j=0;j<5;j++){
   const plume=form(p,'feather',j===4?accent:j%2?0xffe3a6:ivory,t*(.289+.023*j),.025+j*.091,-.011*j,.123,.379+.037*j,.094,-t*(1.779-.204*j));
   if(t<0)plume.rotation.y=Math.PI;
   form(p,'feather',j===4?ivory:gold,t*(.348+.023*j),.055+j*.093,.077-.011*j,.018,.249,.014,-t*(1.779-.204*j))
  }
  for(let j=0;j<3;j++)form(p,'petal',j===1?primary:ivory,t*(.175+j*.038),.038+j*.087,.085,.101,.214,.078,-t*(1.69-j*.31))
 }else if(type===1){
  for(let j=0;j<4;j++){
   let l=group(p,t*.054,-.066,.006*j);
   l.rotation.z=-t*(1.72-.388*j);
   const h=.319+.061*(j%3);
   form(l,'leaf',[base,primary,accent,primary][j],0,h,.017,.14,h,.08);
   form(l,'leaf',0xffefad,0,h*.915,.092,.019,h*.822,.018);
   for(let m of [-1,1])form(l,'leaf',0xffeeab,m*.052,h+.018,.09,.012,h*.189,.011,-m*.68)
  }
 }else if(type===2){
  for(let j=0;j<5;j++){
   let blade=group(p,0,.021,.019*j);
   blade.rotation.z=-t*(1.95-.336*j);
   const h=.276+.177*Math.sin(j*.91);
   mesh(blade,'oct',()=>new T.OctahedronGeometry(),j%2?primary:accent,0,h,0,.137,h,.11);
   mesh(blade,'oct',()=>new T.OctahedronGeometry(),j%2?ivory:primary,.025,h*.955,.064,.076,h*.598,.065);
   cyl(blade,gold,0,.133,0,.088,.159,6,1.34)
  }
 }else if(type===3){
  for(let j=0;j<4;j++){
   const pin=group(p,t*.059,.024,.026*j);pin.rotation.z=-t*(1.82-.292*j);
   const h=.587+.092*j;
   cyl(pin,0x724132,0,h*.55,0,.082,h,8,.67);
   cyl(pin,gold,0,h*.57,0,.088,h*.869,8,.743);
   box(pin,j%2?primary:base,0,h*.654,.082,.087,h*.5,.025);
   form(pin,'drop',accent,0,h,.057,.067,.142,.054)
  }
  ring(p,0xa05c2d,.198*t,.148,.099,.216,.06).rotation.x=0;
  for(let j=0;j<10;j++){
   const a=j*.628;
   box(p,gold,t*.198+.212*Math.sin(a),.148+.212*Math.cos(a),.101,.084,.12,.067).rotation.z=-a
  }
 }else{
  for(let j=0;j<6;j++){
   let fin=group(p,0,.036,-.017*j);
   fin.rotation.z=-t*(2.09-.286*j);
   let h=.265+.177*Math.sin(j*.578);
   form(fin,'petal',j%2?primary:accent,0,h,0,.116,h,.047);
   form(fin,'feather',ivory,0,h,.046,.017,h*.788,.018);
   ball(fin,0xfff6ca,0,h*1.78,.026,.029)
  }
 }
 cabochon(p,.134*t,.076,.147,.145,base,true);
 const unit=bakeParts(p,'paint',1.17);
 wingCache.set(key,unit);return unit
}
function eggFace(){
 const face=group(egg);
 for(let t of [-1,1]){
  let eye=group(egg,.333*t,.016,.824);eye.rotation.y=t*.34;
  eye.name='iris'+t;
  jewelEyes(eye,1.64,0x477787,0x83f4dc);bakeParts(eye,'brass',3);
  const cheek=group(face,.517*t,-.149,.755);
  cheek.rotation.y=t*.603;cheek.rotation.z=t*.154;
  ball(cheek,0xff8887,0,0,0,.142,.068,.039);
  for(let j=-1;j<=1;j++)ball(cheek,0xffefc3,j*.041,0,.038,.009,.02,.009).rotation.z=-.25;
  ball(face,0x813c29,t*.354,.256,.772,.084,.024,.031).rotation.z=-t*.22
 }
 form(face,'knot',0xe67423,0,-.181,.904,.117,.078,.072,Math.PI);
 form(face,'paw',0xffb137,0,-.124,.918,.155,.077,.118);
 ball(face,0xffed9a,-.045,-.101,1.021,.028,.012,.009);
 const brow=group(face,0,.424,.791);brow.rotation.x=-.383;
 medallion(brow,0,0,0,.147,5,0x9a5023);medallion(brow,0,.014,.019,.136,5,gold);
 ball(brow,0xffed7a,-.018,.031,.049,.038,.028,.019);
 bakeParts(face,'paint',1.6);
 const belt=group(egg);
 ring(belt,0x9c5628,0,-.536,0,.86,.044);
 ring(belt,0xffde74,0,-.5,0,.873,.021);
 ring(belt,0xffa62e,0,-.608,0,.839,.025);
 for(let j=0;j<12;j++){
  let a=(j+.5)*Math.PI/6;
  const lace=group(belt,.849*Math.sin(a),-.588,.849*Math.cos(a));
  lace.rotation.y=a;
  shape3(lace,'lace',()=>stroke3([[-.229,0,-.021],[-.115,-.089,-.026],[0,-.11,-.037],[.115,-.089,-.026],[.229,0,-.021]],.015,6,10),0xffda65,0,0,0);
  form(lace,'drop',ivory,0,-.166,-.066,.042,.061,.046)
 }
 cabochon(belt,0,-.57,.876,.147,0x218186,true);
 bakeParts(belt,'brass',1.3)
}
eggFace();
for(const t of [-1,1]){
 const hinge=group(egg,t*.807,-.116,0);hinge.name='pinion'+t
}

function surface(size,draw){let c=document.createElement('canvas');c.width=c.height=size;draw(c.getContext('2d'),size);let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return t}
const lawn=surface(1024,(c,s)=>{
 let g=c.createRadialGradient(486,410,70,500,460,560);g.addColorStop(0,'#a5d86c');g.addColorStop(.64,'#68bd57');g.addColorStop(1,'#318650');c.fillStyle=g;c.fillRect(0,0,s,s);
 for(let j=0;j<3000;j++){c.fillStyle=j%2?'#4186390c':'#fff8a50d';c.beginPath();c.ellipse(rand()*s,rand()*s,rand()*42,rand()*23,rand()*3,0,7);c.fill()}
 for(let j=0;j<12300;j++){let x=rand()*s,y=rand()*s;c.strokeStyle=j%3?'#3c7e3328':'#ffffab65';c.lineWidth=1.4;c.beginPath();c.moveTo(x-2,y-3);c.lineTo(x,y);c.lineTo(x+2,y-4);c.stroke()}
});
let turf=home.children.find(m=>m.material?.color.getHex()===0x8cd854);
if(turf)turf.material=new T.MeshStandardMaterial({map:lawn,roughness:1});
const petTurf=surface(512,(c,n)=>{
 c.drawImage(lawn.image,122,130,772,758,0,0,n,n);
 const shade=c.createLinearGradient(0,0,0,n);
 shade.addColorStop(0,'#0f345ca9');shade.addColorStop(.27,'#196d5445');shade.addColorStop(.69,'#ffefa604');shade.addColorStop(.96,'#3e7a5b15');shade.addColorStop(1,'#21404270');
 c.fillStyle=shade;c.fillRect(0,0,n,n)
});
yard.children[1].material=new T.MeshLambertMaterial({map:petTurf,color:0xaadfb8});
const grass=group(home),garden=[];
function bloom(x,z,scale,col){
 let y=.12*scale;
 for(let j=0;j<5;j++){let a=j*1.2566;garden.push([col,x+Math.cos(a)*.086*scale,y,z+Math.sin(a)*.086*scale,.073*scale,.05*scale,.073*scale])}
 garden.push([0xffb126,x,y+.046,z,.061*scale,.049*scale,.061*scale])
}
for(let j=0;j<460;j++){
 let a=rand()*6.283,r=6.15+rand()*2.31,x=r*Math.sin(a),z=r*Math.cos(a);
 if(Math.abs(x)<1.64&&z>0||z<-3.6)continue;
 if(j%6===1)bloom(x,z,.55+rand()*.7,[ivory,0xff8a78,0xffdd54,0xc9b8ff][j%5%4]);
 else garden.push([j%2?0x65b839:0xb1e953,x,.042,z,.045,.072+rand()*.118,.037])
}
for(let a of [-1,1])for(let j=0;j<26;j++){
 let x=a*(5.69+rand()*.96),z=-.86+rand()*2.18;
 garden.push([j%2?0x308861:0x42a85d,x,.087,z,.33,.32,.3]);
 if(j%2===0)for(let k=0;k<5;k++)garden.push([j%4?0xff88a9:0xfff8da,x+Math.sin(k*1.257)*.095,.401,z+Math.cos(k*1.257)*.095,.082,.071,.084])
}
const beds=new T.InstancedMesh(new T.SphereGeometry(1,9,6),new T.MeshStandardMaterial({roughness:.84}),garden.length);
garden.forEach(([c,x,y,z,w,h,d],i)=>{let mat=new T.Matrix4().makeScale(w,h,d);mat.setPosition(x,y,z);beds.setMatrixAt(i,mat);beds.setColorAt(i,new T.Color(c))});grass.add(beds);
for(let a of [-1,1]){
 for(let j=0;j<4;j++){let p=cyl(home,0xffdfa0,a*(1.18+j*.65),.029,1.81-j*.105,.31,.057,7);p.scale.z*=.69;p.rotation.y=j*.61}
 for(let j=0;j<5;j++)box(house,0xb86943,a*(1.33+j*.529),.31,1.711,.447,.228,.095);
 box(house,0xbf6640,a*2.48,.866,1.974,1.67,.287,.321);
 for(let j=0;j<7;j++){let x=a*2.48+(j-3)*.214;ball(house,0x469752,x,1.041,1.99,.152,.155,.145);ball(house,j%2?0xff97ae:ivory,x,1.158,2.025,.108)}
 box(house,0x864528,a*1.187,1.919,1.778,.084,.57,.131);
 box(house,0x654235,a*1.187,2.139,1.938,.12,.093,.396);
 cyl(house,0x603c2c,a*1.187,2.015,2.082,.161,.106,6,.59);ball(house,0xffdd7e,a*1.187,1.872,2.082,.125,.194,.125).material.emissive.setHex(0xf99134);
 cyl(house,0x67442c,a*1.187,1.7,2.082,.112,.074,6);
 for(let j=0;j<4;j++){let tile=box(house,0x38a295,a*(.1+j*.18),1.059,1.921,.152,1.983,.029)}
 for(let j=0;j<3;j++){let m=box(house,0xd6fbff,a*2.47-.45+j*.365,1.95-j*.147,1.842,.059,.37,.012);m.rotation.z=-.63}
}
for(let j=-8;j<9;j++){let x=.51*j;let beam=cyl(house,0xff7144,x,4.657,0,.161,.49,14);beam.rotation.z=Math.PI/2}
for(let a of [-1,1])for(let i=0;i<5;i++)for(let j=0;j<2;j++){
 let o=box(house,ivory,a*4.34,4.487-i*.354,(.255+i*.47)*(j?-1:1),.19,.294,.76);o.rotation.x=(j?-1:1)*.635
}
let smoke=[];for(let j=0;j<5;j++){let p=ball(sky,0xffffff,0,0,0,.15);p.material=new T.MeshBasicMaterial({color:0xfffaf1,transparent:true,depthWrite:false});smoke.push(p)}
for(let a of [-1,1]){
 ball(body,wood,a*.262,1.887,.412,.266,.24,.105);
 ball(body,gold,a*.262,1.898,.482,.237,.216,.081);
 ball(body,0x245574,a*.262,1.905,.536,.187,.164,.074);
 ball(body,0x97f3ff,a*.262-.048,1.952,.596,.071,.037,.019,-.43);
 ball(body,0xffdc75,a*.201,.789,.414,.044);
 box(body,0x12607e,a*.208,.77,.34,.091,.384,.067).rotation.z=-a*.17;
 for(let j=0;j<2;j++)cyl(bar,j?0x63e5c4:0x3d5677,a*(.81+j*.184),0,0,j?.137:.39,.062,28).rotation.z=1.571;
}
box(body,0x723c2c,0,1.88,.48,.15,.074,.061);
box(body,0xe94c3b,.509,.893,-.076,.362,.16,.106).rotation.z=-.61;
box(body,0x114d73,0,.498,.389,.328,.141,.056);
for(let j=0;j<3;j++)cyl(shop,0xd97f23,0,.45+j*.15,0,.54,.03,48);
for(let j=0;j<16;j++){let a=j*Math.PI/8;for(let p of [gym,shop]){let q=box(p,ivory,1.566*Math.sin(a),.288,1.566*Math.cos(a),.104,.028,.056);q.rotation.y=a}}
const motes=group(home),trail=group(flight),fluffs=[],glints=[];
for(let j=0;j<21;j++){let q=mesh(motes,'oct',()=>new T.OctahedronGeometry(),j%3?ivory:gold,0,0,0,.024,.046,.024);glints.push(q)}
for(let j=0;j<14;j++){let o=cloud(flight,(j%2?-1:1)*(4+rand()*12),0,-8-rand()*14,.52+rand()*.86);fluffs.push(o)}
const trailMat=new T.MeshBasicMaterial({color:0xfff4bc,transparent:true,opacity:.8,depthWrite:false});
for(let j=0;j<21;j++){let o=mesh(trail,'oct',()=>new T.OctahedronGeometry(),0xfff4bc,0,0,0,1,1,1);o.material=trailMat}
const balloon=group(sky,-9,2.54,-5.91);
for(let j=0;j<10;j++){let a=j*Math.PI/5;ball(balloon,j%2?0xff664e:ivory,Math.cos(a)*.48,.6,Math.sin(a)*.48,.537,1.118,.537)}
cyl(balloon,0xaf5339,0,-.929,0,.237,.366,12,1.3);for(let a of [-1,1])box(balloon,wood,a*.203,-.542,0,.033,.68,.033);
function breeze(t){windClock.value=t;breezeGarden(t);
 balloon.position.y=8.537+Math.sin(t*.48)*.59;balloon.position.x=-12.197+Math.cos(t*.22)*1.86;balloon.rotation.z=.094*Math.sin(t*.62);
 smoke.forEach((p,j)=>{let u=(j/5+t*.265)%1;p.position.set(2.7+u*.65,5.19+u*1.64,-5.72);p.scale.setScalar(.084+u*.295);p.material.opacity=.57*(1-u)});
 glints.forEach((p,j)=>{let u=(t*.28+j*.34)%1;p.position.set(Math.cos(j*3.78)*6.94+.23*Math.sin(t+j),.34+u*1.78,Math.sin(j*3.78)*5.96);p.scale.setScalar(.042*Math.sin(u*Math.PI))});
groves.forEach((o,j)=>o.rotation.z=.021*Math.sin(t*1.3+j));if(training)bar.visible=false;
 else{bar.position.set(0,.65,0);bar.scale.setScalar(1)}
}
const pinions=[egg.getObjectByName('pinion-1'),egg.getObjectByName('pinion1')];
function flightDetails(t,y,v,step,hatched){
 pinions.forEach((p,j)=>p.rotation.z=(j?1:-1)*(.14+Math.sin(t*14)*.29));
 trail.visible=!hatched;
 trail.children.forEach((p,j)=>{let k=(t*1.47+j/21)%1;p.position.set(egg.position.x+Math.cos(j*2.38)*(.25+k*.47),y-.49-k*(1+v*.14),egg.position.z+.14+Math.sin(j)*.35);p.scale.set(.063*(1-k),(.129+v*.003)*(1-k),.06*(1-k))});
 fluffs.forEach((p,j)=>{p.position.y=y+(((j*11.3-y*.68)%34)+34)%34-17;p.visible=step<9||step>=18&&step<24});
}
home.traverse(m=>{if(m.isMesh&&m.material&&!m.material.transparent){m.receiveShadow=true;m.castShadow=!m.isInstancedMesh}});
for(let movable of [body,bar,coin,player])movable.traverse(m=>m.castShadow=false);

let levels=[],rewards=[],spark=[];
for(let i=0;i<world.length;i++){let l=group(flight,0,10+i*15,0);levels.push(l);


for(let a of [-1,1]){let o=island(l,5.3*a,2.1+a*1.3,-2.5,.81,hue[i]);
if(i>=10)landmark(o,i,a);
if(i===0){tree(o,0,0,0,1.4);tree(o,1,0,.7,.67)}
if(i===1){cloud(o,0,0,0,.86);for(let j=-1;j<=1;j++){let h=j?2:3.7;cyl(o,ivory,j*1.31,h/2,0,.67,h,8);cyl(o,0xe55187,j*1.31,h+.66,0,.85,1.48,8,.01)}}
if(i===2)for(let j=-2;j<=2;j++)cyl(o,j%2?0x96fbff:0x4bbcff,j*.76,1,rand(),.66,4+rand()*3,5,.01).rotation.z=-j*.21;
if(i===3){cyl(o,0x653040,0,1.39,0,2.4,2.8,9,.51);cyl(o,0xff5e15,0,2.8,0,1.22,.23);for(let j=0;j<10;j++)ball(o,gold,rand()*2-1,3+rand()*2,rand(),.13)}
if(i===4){ball(o,0x9160e2,0,2,0,1.94);ring(o,gold,0,2,0,2.86,.22).rotation.z=.41}
if(i===5){for(let j=-1;j<=1;j++)cyl(o,ivory,j*1.37,1.84,0,.37,3.68,10);box(o,gold,0,3.85,0,4.5,.52,2);ball(o,0xff9a26,0,5.04,0,1.06)}
if(i===6)tree(o,0,0,0,1.3,'sakura');
if(i===7){for(let j=-2;j<=2;j++){cyl(o,j%2?0xff876e:0xffb6b0,j*.78,1.1,0,.19,2.4+j*.53,7);ball(o,0xb3fcff,j*.78,3.7+j*.49,0,.22+j*.045)}ball(o,ivory,0,1.6,.65,.87)}
if(i===8){for(let j=-1;j<=1;j++)box(o,0x4956a1,j*1.24,1.7,0,1.18,3.9-Math.abs(j),1.42);for(let j=0;j<4;j++)box(o,gold,.31*(j%2),4+j*.55,.68,.26,.94,.23).rotation.z=j%2?.65:-.65}
if(i===9){for(let j=0;j<5;j++){let arch=ring(o,[0x9d83fc,0x78bbff,0x76ffe5,0xffed99,0xff9be5][j],0,1,0,1.25+j*.26,.135);arch.rotation.x=0}ball(o,ivory,0,1.1,0,.75)}
}
rewards.push(group(flight));rewards[i].visible=false}
for(let i=0;i<72;i++){let o=box(flight,hue[i%6],0,0,0,.13,.22,.07);spark.push(o)}
const skyColors=['#259deb','#849aff','#2472ba','#802d56','#27184f','#fe7951'],bottom=['#d1f4ff','#ffcfe3','#b0fcff','#ff9842','#ad74fb','#ffe577'];skyColors.push('#eb7ba3','#094891','#343377','#121445');bottom.push('#ffedcb','#45f4d4','#bdacff','#2ae3cc');
skyColors.push(...["#236574", "#cd6630", "#514065", "#138e8b", "#e15791", "#1961a6", "#1a1244", "#6434ad", "#090e31", "#812747", "#905121", "#006d86", "#3675d8", "#075182", "#9a2739", "#0f2747", "#3462b9", "#461842", "#39439d", "#170f37", "#0e9ec2", "#27475c", "#9a3925", "#53227f", "#1c6287", "#703830", "#11122b", "#32414c", "#476ee5", "#2a1849", "#7c2044", "#441628", "#252041", "#1a4365", "#2e488b", "#212359", "#5c1b52", "#0c092b", "#165789", "#331369"]);bottom.push(...["#98ffdb", "#ffe9a5", "#f4ae76", "#e0ffce", "#ffe6a0", "#94fcff", "#b26be6", "#ffa0c5", "#584cba", "#ffd97c", "#ffe795", "#b4ffdf", "#fffbb0", "#98faff", "#ffcb80", "#69fdc8", "#ffe3fb", "#ff7757", "#b7edff", "#c9635a", "#fdf781", "#a4e8ff", "#ffd473", "#f3aeff", "#b9f6fc", "#eeb982", "#51c6b1", "#e3eddb", "#ffc3d3", "#ebb3ff", "#ffbbce", "#ff912e", "#cfccff", "#b2f7bd", "#c6fff9", "#d150f0", "#f6965e", "#7630c1", "#ffe8c9", "#ffc655"]);
function background(i){document.body.style.background='radial-gradient(ellipse at 24% 24%,#fff9dc66,transparent 43%),linear-gradient(165deg,'+skyColors[i]+' 5%,'+bottom[i]+' 104%)'}
let keys=new Set(),dest=null,f=null,training=false,progress=0,elapsed=0,moving=false,previous=performance.now(),now=0,homeDist=0;
function resize(){let a=innerWidth/innerHeight;renderer.setSize(innerWidth,innerHeight);cam.aspect=a;cam.fov=68;cam.updateProjectionMatrix();homeDist=Math.max(24.8,26/a)}
addEventListener('resize',resize);resize();background(0);
const fmt=n=>n.toLocaleString('en-US'),sum=()=>g.pets.reduce((a,b)=>a+b,0),income=()=>roundCoins(g.yard.reduce((a,id)=>a+kinds[id].pay,0)),cost=()=>Math.ceil(10*g.rate**1.68),level=()=>need.filter(n=>n<=g.power).length-1;
const compact=n=>n>=1e15?(n/1e15).toFixed(2)+'Q':n>=1e12?(n/1e12).toFixed(2)+'T':n>=1e9?(n/1e9).toFixed(2)+'B':n>=1e6?(n/1e6).toFixed(2)+'M':n>=100000?(n/1000).toFixed(1)+'k':fmt(n);
function meter(i,b){
 $('zone').textContent=String(i+1).padStart(2,'0')+'　'+world[i];$('luck').textContent=b<0?'上升中':'传说 '+odds[b][4]+'%';
 Array.from($('slots').children).forEach((el,j)=>{el.className=j===b?'lit':j<b?'passed':'';el.textContent=(j<b?'✓ ':'')+bands[j]})
}
function ui(){applyGraphics();$('fps').hidden=!g.prefs?.showFps;
$('money').textContent=compact(g.money);$('power').textContent=compact(g.power);
$('income').textContent='金币 +'+compact(income())+' / 秒';$('rate').textContent='哑铃 Lv.'+dumbbellLevel()+' · +'+compact(g.rate)+'/秒';
updateWeight();$('liftTitle').textContent='升级哑铃 · U';$('upgrade').title='下一级 · '+weightName(dumbbellLevel()+1);$('cost').textContent=compact(cost())+' 金币 · '+compact(g.rate)+' → '+compact(nextRate())+'/秒';$('book').textContent='宠物栏 '+g.yard.length+'/'+g.limit;preferences();
$('train').classList.toggle('active',training);$('train').innerHTML=training?'训练中<small>'+weightName(dumbbellLevel())+'</small>':'去训练<small>'+weightName(dumbbellLevel())+'</small>';
gymTag.innerHTML='免费训练 <em>+'+compact(g.rate)+'/秒</em>';shopTag.innerHTML='提速 <em>'+compact(cost())+' 金币</em>';
let i=level(),b=tier(i,g.power),goal=floors[i][b+1]??need[i+1];
if(!f)meter(i,b);$('hint').innerHTML=(!storage?'未能存档 · ':'')+(goal?'再练 <strong style="color:#ffe280">'+fmt(goal-g.power)+'</strong> 力量到'+(b<2?bands[b+1]:world[i+1])+'　·　目标 '+fmt(goal)+'　·　约 '+fmt(Math.ceil((goal-g.power)/g.rate))+' 秒':'永恒星冠　·　已抵达最高处');
yardTag.innerHTML='宠物院子 <em>'+g.yard.length+' / '+g.limit+'</em>';populate();progressUI();save()}
function buy(){if(f)return;if(g.money<cost())return toast('还差 '+fmt(cost()-g.money)+' 金币，投蛋可增加收入');g.money-=cost();const rate=nextRate();g.liftLevel=dumbbellLevel()+1;g.rate=rate;note(580);note(880,.24,.11);toast(weightName(g.liftLevel)+' · 每秒 +'+fmt(g.rate)+' 力量');ui()}
function train(){if(!f)dest=new V(-4.27,0,2.51)}
function launch(){if(f||$('modal').open)return;drag=null;dest=null;keys.clear();f={time:0,path:trajectory(flightPower()),target:destination(),band:tier(destination(),flightPower()),last:-1,from:player.position.clone(),hatched:false};missionStart();$('toast').hidden=true;brush.clearRect(0,0,fx.width,fx.height);document.body.classList.add('fly');meter(0,-1);background(0);flight.visible=true;egg.visible=true;egg.scale.setScalar(.4);colorEgg(0);note(392);note(588,.25,.1)}
function worldText(layer){let i=Math.floor(layer/3),b=layer%3;meter(i,b);background(i);colorEgg(i);if(!b){f.flash=f.time;if(f.path.index<75||i%4===0)sweep(410,820,.18)}if((!b&&f.path.index<75)||layer===f.path.index)note(380*1.055**(layer%18),.2)}
// The falling egg, shell and newborn share a fixed point on the garden pad.
const padStage=group(scene,0,.063,3.54);
padStage.visible=false;
const landingShadow=ball(padStage,0x684624,0,.007,0,.65,.012,.54);
landingShadow.material=new T.MeshBasicMaterial({color:0x70432b,transparent:true,opacity:.23,depthWrite:false});
const halo=ring(padStage,ivory,0,.032,0,1,.033);
halo.material=new T.MeshBasicMaterial({color:0xfffbc9,transparent:true,depthWrite:false});
const shards=group(padStage),seams=group(padStage),burst=group(padStage);
const shellSkin=new T.MeshStandardMaterial({color:0xffffff,side:T.DoubleSide,roughness:.32});
const fracture=new T.MeshBasicMaterial({color:0xfff7ba});
const jag=(i,t)=>i*2*Math.PI/8+.114*Math.sin(t*29+i*3)+.071*Math.cos(t*51+i);
function shellPoint(theta,phi,r=1){
 const h=Math.cos(theta),a=.91*Math.sin(theta)*(1-h*.135)*r;
 return [-Math.cos(phi)*a,h*1.18*r,Math.sin(phi)*a]
}
for(let i=0;i<8;i++){
 const pos=[],uv=[],ind=[],path=[];
 for(let row=0;row<=36;row++){
  const t=row/36,theta=t*Math.PI,a=jag(i,t),b=i===7?jag(0,t)+2*Math.PI:jag(i+1,t);
  path.push(new V(...shellPoint(theta,a,1.015)));
  for(let col=0;col<=8;col++){
   const phi=a+(b-a)*col/8;
   pos.push(...shellPoint(theta,phi));uv.push(phi/(2*Math.PI),1-t);
   const k=row*9+col;if(row&&col)ind.push(k-10,k-1,k-9,k-9,k-1,k)
  }
 }
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(ind);geo.computeVertexNormals();
 shards.add(new T.Mesh(geo,shellSkin));
 seams.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(path),48,.021,5,false),fracture))
}
for(let j=0;j<48;j++){
 let m=mesh(burst,'oct',()=>new T.OctahedronGeometry(),[ivory,gold,0x67fffa,0xff95bc][j%4],0,0,0,.06,.1,.06);
 m.rotation.z=j
}
const sat=x=>Math.min(1,Math.max(0,x)),smooth=x=>{let v=sat(x);return v*v*(3-2*v)};
function landingTimes(path){
 const top=path.duration,drop=1.51+Math.min(1.21,(path.peak-10)*.004);
 return {top,drop,ground:top+.19+drop,split:top+.19+drop+1.05,reveal:top+.19+drop+1.25}
}
function returnFlight(t,times){
 const {top,drop,ground,split}=times,u=t-ground,fall=sat((t-top-.19)/drop);
 if(!f.falling){
  f.falling=true;f.topScale=egg.scale.x;
  levels.forEach(l=>l.visible=false);fluffs.forEach(o=>o.visible=false);
  spark.forEach(m=>m.visible=false);
  f.fromRot=egg.rotation.clone();f.topZ=-egg.position.z;
  $('luck').textContent=bands[f.band]+' · 已锁定';
  sweep(772,145,drop)
 }
 const remaining=1-fall*fall;
 $('height').textContent='↓ '+Math.ceil(f.path.peak*10*remaining)+' m';
 const horizon=.46;
 if(fall<horizon){
  let k=smooth(fall/horizon);
  const z=f.topZ+(12.9-f.topZ)*k;
  egg.position.set(0,k*1.18,-z);
  egg.rotation.set(f.fromRot.x*(1-k),f.fromRot.y*(1-k)+k*Math.PI*2,.1*Math.sin(t*6)*(1-k));
  egg.scale.setScalar(f.topScale*(1-k)+.69*k);
  pinions.forEach((o,i)=>o.rotation.z=(i?1:-1)*(.12+.22*Math.sin(t*8)));
  trail.visible=fall>.09;
  trail.children.forEach((v,i)=>{let l=(i/21+t*1.45)%1;v.position.set(.27*Math.sin(i*2.4),egg.position.y+.85+3*l,-z-.1);v.scale.set(.07,.33,.07).multiplyScalar(1-l)});
  flightFX(t,ground,f.path.peak*remaining,32*k);return
 }
 if(!f.garden){
  f.garden=true;flight.visible=false;home.visible=sky.visible=padStage.visible=true;
  padStage.add(egg);egg.visible=true;hands.visible=false;background(0);
  shellSkin.map=shell.material.map;shellSkin.needsUpdate=true;
  brush.clearRect(0,0,fx.width,fx.height);
 }
 sparkleHatch(u,t);
 const descent=sat((fall-horizon)/(1-horizon)),rise=12.6*(1-.53*descent-.47*descent*descent);
 const bounce=u<0?0:u<.36?9.8*u*(.36-u):u<.56?9.8*(u-.36)*(.56-u):0;
 const scale=.69,base=1.18*scale,crack=sat((u-.5)/.55);
 const impactY=u>=0&&u<.15?.16*Math.sin(u/.15*Math.PI):0;
 let height=base+rise+bounce-base*impactY;
 const distance=Math.max(3.55,2.81/cam.aspect);
 cam.position.set(0,1.65,3.54+distance);
 const viewY=1.05+rise*.71+.34*smooth((u-.64)/.65);
 cam.rotation.set(Math.atan2(viewY-1.65,distance),0,0,'YXZ');
 cam.fov=63+5*(1-descent)-6*smooth((u-.29)/.76);cam.updateProjectionMatrix();
 egg.position.set(0,height,0);egg.scale.set(scale*(1+impactY*.52),scale*(1-impactY),scale*(1+impactY*.52));
 egg.rotation.set(0,.08*Math.sin(t*5),(.12*(1-descent)+.18*crack)*Math.sin(t*(crack?36:9)));
 landingShadow.scale.set(.67,.01,.51).multiplyScalar(1-.55*sat(rise/12));landingShadow.material.opacity=.29/(1+rise);
 if(u>=0&&!f.grounded){f.grounded=true;sweep(145,40,.16);$('height').textContent='落地';note(244,.16,.36)}
 if(u>=.5&&!f.cracked){f.cracked=true;$('height').textContent='正在破壳';sweep(1100,288,.08);note(680,.095,.19);note(890,.12,.37)}
 halo.visible=u>=0&&u<.55;halo.scale.setScalar(.42+2*sat(u/.55));halo.material.opacity=1-sat(u/.55);
 seams.visible=crack>0&&t<split;
 seams.position.copy(egg.position);seams.rotation.copy(egg.rotation);seams.scale.copy(egg.scale);
 seams.children.forEach((m,j)=>{m.visible=crack>=(j*3%8)/10;m.geometry.setDrawRange(0,Math.floor(48*sat(2.6*crack))*30)});
 const open=t-split;shards.visible=open>=0&&open<.95;burst.visible=open>=0&&open<1.5;
 if(open>=0){
  if(!f.opened){f.opened=true;egg.visible=false;$('height').hidden=true;sweep(280,1397,.22)}
  shards.children.forEach((m,i)=>{
   let a=(i+.5)*Math.PI/4,k=sat(open/.91),r=1.74*(1-(1-k)**3);
   m.position.set(-Math.cos(a)*r,base+(1.55+i%3*.57)*open-4.62*open*open,.64*Math.sin(a)*r);
   m.rotation.set(3*open*Math.sin(a),open*(i%3-1),3*open*Math.cos(a));
   m.scale.setScalar(scale*(1-smooth((open-.14)/.61)))
  });
  burst.children.forEach((m,j)=>{
   let a=j*2.4,r=open*(1.4+.43*(j%7)),k=.039*(1-sat(open/1.49));
   m.position.set(Math.sin(a)*r,.68+open*(2.15+j%9*.59)-5.36*open*open,.51*r*Math.cos(a));
   m.rotation.set(t*5,j,t*4);m.scale.set(k,2*k,k)
  })
 }
}
function newborn(u,t){
 const reward=rewards[f.target],p=sat(u/.41);
 if(reward.parent!==padStage)padStage.add(reward);
 reward.scale.setScalar((.1+.97*(1-(1-p)**3)+.13*Math.sin(p*Math.PI))*Math.min(1,cam.aspect*1.1));
 reward.position.set(0,.01+.33*Math.sin(p*Math.PI)+.046*Math.abs(Math.sin(4*u)),0);
 reward.rotation.y=.29*Math.sin(u*3);reward.children[0].userData.pose(t);
 flightFX(t,t-u,0,0)
}
function finishReveal(){
 const reward=rewards[f.target];reward.visible=false;flight.add(reward);flight.add(egg);padStage.visible=false;
 seams.visible=shards.visible=burst.visible=false;brush.clearRect(0,0,fx.width,fx.height);
 spark.forEach(m=>m.visible=true);f=null;home.visible=sky.visible=true;flight.visible=false;$('banner').hidden=true;
 document.body.classList.remove('fly');cam.fov=68;cam.updateProjectionMatrix();background(0);ui();homeCam()
}

function fly(dt){
f.time+=dt;
const t=f.time,L=f.target,times=f.times??=landingTimes(f.path),end=times.reveal;
if(t<times.top||!f.atTop){
 let a=Math.min(t,times.top),y=f.path.at(a),velocity=f.path.speed(a),step=Math.min(f.path.index,Math.floor((y-10)/5));
 if(step>f.last){f.last=step;worldText(step)}
 $('height').textContent='↑ '+Math.round(y*10)+' m';
 launchView(a,y,velocity,step,times.top+.01);
 impact(a,times.top+1);flightFX(a,times.top+1,y,velocity);
 if(t>=times.top)f.atTop=true;
 return
}
returnFlight(t,times);
if(t>=end&&!f.hatched){f.hatched=true;let id=rewardRoll(L,f.band),v=kinds[id],inside=receive(id);f.enchanted=v.enchant;if(v.enchant){note(1319,.42,.45);note(1568,.65,.61)}egg.visible=false;let reward=rewards[L];reward.clear();pet(reward,id);reward.visible=true;ui();[523,659,784,1046].forEach((n,j)=>note(n,.4,.1*j));$('banner').hidden=false;$('banner').innerHTML='<small>'+world[L]+' '+bands[f.band]+'　·　'+ranks[v.r]+'　Lv.'+(v.r+1)+'</small>'+(v.enchant?'<small class="glowing" style="color:#'+v.magic.shine.toString(16).padStart(6,'0')+'">✦ '+charmLabel(v)+'</small>':'')+(f.newPet?'✦ 新 · ':'')+v.name+'<small>'+(inside?'入住院子':'已存入仓库')+'　·　单只 '+fmt(v.pay)+' 金币 / 秒</small><small>✦ +1　'+(skins.some(([,n])=>n===g.hits)?'解锁新尾迹':(g.stars||15)+' / 15')+'</small>'}
if(f.hatched)newborn(t-end,t);
if(t>end+(f.enchanted?3.1:2.05))finishReveal()
}
function homeCam(){firstCam(0)}
function walk(dt){let x=Number(keys.has('d')||keys.has('arrowright'))-Number(keys.has('a')||keys.has('arrowleft')),z=Number(keys.has('s')||keys.has('arrowdown'))-Number(keys.has('w')||keys.has('arrowup')),p=player.position;let side=x;x=side*Math.cos(yaw)+z*Math.sin(yaw);z=z*Math.cos(yaw)-side*Math.sin(yaw);
if(x||z)dest=null;if(dest){x=dest.x-p.x;z=dest.z-p.z;if(Math.hypot(x,z)<.14){dest=null;x=z=0}}
let len=Math.hypot(x,z);moving=len>0;if(moving){let speed=Math.min(4.2*dt,dest?len:99);p.x+=x/len*speed;p.z+=z/len*speed;player.rotation.y=Math.atan2(x,z);p.z=Math.max(.8,Math.min(7.2,p.z));p.x=T.MathUtils.clamp(p.x,-6.45,6.45);if(Math.hypot(p.x,p.z)>7.5)p.multiplyScalar(7.5/Math.hypot(p.x,p.z))}else player.rotation.y*=.83;
let at=Math.hypot(p.x+4.27,p.z-2.51)<1.68,inShop=Math.hypot(p.x-4.27,p.z-2.51)<1.68;vertical(dt,at||inShop?.31:.07);bar.visible=!at;coin.visible=!inShop;
if(at!==training){training=at;progress=0;ui()}
if(training&&!inAir){progress+=dt;if(progress>=1){progress--;let prev=level(),before=tier(prev,g.power);g.power+=g.rate;if(level()>prev){toast('解锁 '+world[level()]+'！按 Q 投蛋');note(740)}else if(tier(prev,g.power)>before){toast(bands[tier(prev,g.power)]+'！传说概率升至 '+odds[tier(prev,g.power)][4]+'%');note(820)}ui()}}
body.position.y=moving?.135*Math.abs(Math.sin(now*12)):training?.15+.15*Math.sin(now*7):.036*Math.sin(now*3);body.rotation.z=moving?.085*Math.sin(now*12):0;
coin.rotation.y=now*1.34;coin.rotation.z=.1*Math.sin(now*1.73);coin.position.y=1.6+.085*Math.sin(now*3);petModels.forEach(({o,model,x,z,rows},i)=>{let t=now*.94+i*7.1;model.userData.pose(t);o.position.x=x+Math.sin(t)*(petModels.length<7?.31:.109);o.position.z=z+Math.cos(t*.68)*.58/rows;model.position.y=.055*Math.abs(Math.sin(3*t));model.rotation.y=.49*Math.cos(t)});
firstCam(dt);
}
let page=0,region=0,readBand=0;
function rememberPets(){
 g.seen??=Array(species.length).fill(false);
 g.pets.forEach((n,i)=>{if(n)g.seen[i%species.length]=true})
}
function sellPet(id,count){
 if(!Number.isInteger(count)||count<1||count>g.pets[id]||!kinds[id])return 0;
 rememberPets();
 g.pets[id]-=count;
 let spare=g.pets[id];
 g.yard=g.yard.filter(i=>i!==id||spare-->0);
 if(g.auto)sortYard();
 let price=priceOf(kinds[id],count);
 g.money=roundCoins(g.money+price);
 return price
}
function sale(id){
 const v=kinds[id],m=$('modal'),stock=g.pets[id],scroll=$('cards').scrollTop;
 if(!stock)return;
 const free=stock-g.yard.filter(i=>i===id).length;
 m.innerHTML=`<header><div><h2>出售 · ${v.name}　${charmLabel(v)}</h2><button id="cancelSale">取消</button></div></header>
 <section class="controls"><p>${world[v.w]}　·　${ranks[v.r]}　·　拥有 ${stock} 只，仓库 ${free} 只</p>
 <strong>每只 ${fmt(v.pay)} 金币 / 秒 × 5 ＝ ${fmt(priceOf(v))} 金币</strong>
 <div class="flex"><label>出售数量　<input id="units" type="number" value="1" min="1" max="${stock}" step="1"></label>${free?'<button id="spares">选全部库存</button>':''}</div>
 <p id="warning"></p><button id="sellNow" class="expand"></button></section>`;
 let qty=$('units'),ok=$('sellNow');
 function show(){
 let n=qty.valueAsNumber;ok.disabled=!Number.isInteger(n)||n<1||n>stock;
 $('warning').textContent=ok.disabled?'请输入 1 到 '+stock+' 之间的整数':(n>free?'将卖掉院子里正在赚金币的 '+(n-free)+' 只。':'仅出售仓库中的宠物。')+'出售后无法撤销。';
 ok.textContent=ok.disabled?'数量无效':'确认出售 '+n+' 只　＋'+fmt(priceOf(v,n))+' 金币'
 }
 qty.oninput=show;if(free)$('spares').onclick=()=>{qty.value=free;show()};show();
 $('cancelSale').onclick=()=>{panel();$('cards').scrollTop=scroll};
 ok.onclick=()=>{let n=qty.valueAsNumber,paid=sellPet(id,n);if(!paid)return;ui();note(880);panel('售出 '+v.name+' ×'+n+'，获得 '+fmt(paid)+' 金币');$('cards').scrollTop=scroll}
}
function petCard(v,active){
 let id=v.id,equipped=active[id],owned=page===2?charms.reduce((n,_,i)=>n+g.pets[id+i*species.length],0):g.pets[id],free=owned-equipped;
 const move=equipped?`<button data-move="${id}" data-dir="-1">卸下</button>`:'';
 const wear=free?`<button data-move="${id}" data-dir="1">装备</button>`:'';
 let controls=page===2?(owned?'拥有 ×'+owned:g.seen[id]?'已发现':'尚未收集'):page===3?`<button class="sell" data-sell="${id}">出售 · ${fmt(priceOf(v))} 金币 / 只</button>`:`<div class="wear">${page===0?'':wear}${page===1?'':move}</div>`;
 return `<div class="card" style="--c:${colors[v.r]}"><div class="flex"><strong>${ranks[v.r]} Lv.${v.r+1}</strong><span>${page===2?'档位 '+odds[readBand][v.r]+'%':world[v.w]}</span></div>
 <button data-view="${id}" class="preview">${v.name}　3D ↗ ${page===2?'':'×'+(page===0?equipped:page===1?free:owned)}</button>
 ${v.enchant?'<span class="ench" style="color:'+v.magic.ink+'">✦ '+charmLabel(v)+'</span>':''}<strong class="per">${page===2?'基础':'每只'} +${fmt(v.pay)} 金币 / 秒</strong>
 ${page===2?'':'<span>已装备 '+equipped+'　·　仓库 '+free+'　·　共 +'+fmt(equipped*v.pay)+'/秒</span>'}${controls}</div>`
}

function manage(tab=4){keys.clear();dest=null;page=tab;region=level();readBand=tier(region,g.power);let m=$('modal');m.className='manage';panel();m.showModal()}
function panel(msg='',keep=false){
const m=$('modal'),old=keep?($('cards')?.scrollTop||0):0,active=Array(kinds.length).fill(0);g.yard.forEach(i=>active[i]++);
let list=kinds.filter(v=>page===5?v.enchant&&g.pets[v.id]>0:page>=3?g.pets[v.id]>0:page===2?!v.enchant&&v.w===region:page===1?g.pets[v.id]-active[v.id]>0:active[v.id]>0).sort((a,b)=>page===3?a.pay-b.pay:b.pay-a.pay);
let price=expandCost(),available=g.capacity<50;
m.innerHTML=`<header><div><h2>已装备　${g.yard.length} / ${g.limit}</h2><b>🪙 ${fmt(g.money)}　 +${fmt(income())} / 秒</b><button id="close">返回游戏 ×</button></div></header>
<section class="controls"><div class="flex"><label>出场上限　<select id="limit">${Array.from({length:g.capacity+1},(_,i)=>'<option '+(g.limit===i?'selected':'')+' value="'+i+'">'+i+' 只</option>').join('')}</select></label>
<span>院子 Lv.${1+(g.capacity-10)/5} · 容量 ${g.capacity}</span><button id="expand" class="expand" ${available?'':'disabled'}>${available?'扩建 +5　🪙 '+fmt(price):'已满级 · 50 只'}</button></div>
<div class="flex"><button id="best">一键装备最佳</button><button id="auto" class="${g.auto?'auto':''}">自动装备　${g.auto?'开':'关'}</button><span class="fine">${msg||'只有院子里的宠物赚金币，同种可叠加。'}</span></div></section>
<div class="tabs">${[4,0,1,5,3,2].map(j=>{let n=['院子 '+g.yard.length,'仓库 '+(sum()-g.yard.length),'图鉴 '+g.seen.filter(Boolean).length+'/'+species.length,'出售商店','全部 '+sum(),'✦ 附魔 '+g.pets.slice(species.length).reduce((a,b)=>a+b,0)][j];return '<button data-tab="'+j+'" class="'+(j===page?'active':'')+'">'+n+'</button>'}).join('')}</div>
<div id="details" class="flex">${page===2?'<select id="region">'+world.map((w,i)=>'<option value="'+i+'" '+(region===i?'selected':'')+'>'+(i+1)+' · '+w+'　'+fmt(need[i])+' 力量</option>').join('')+'</select><select id="readBand" aria-label="查看高度">'+bands.map((s,j)=>'<option value="'+j+'" '+(readBand===j?'selected':'')+'>'+s+' · '+fmt(floors[region][j])+' 力量</option>').join('')+'</select><span class="fine">传说 '+odds[readBand][4]+'% · 每档 6 种等概率</span>':'<span class="fine">'+(page===5?'每只独立抽取，最多一种附魔。点宠物可预览所有外观。':page===3?'按收益从低到高 · 售价为每秒收入的 5 倍，优先卖仓库中的宠物。':page===4?'每张卡显示单只收入和已装备总收入。':page?'仓库不限数量，放入院子后才有收益。':'按单只收益从高到低排列。手动调整会关闭自动选择。')+'</span>'}</div>
${page===5?'<section id="rates">'+charms.slice(1).map(c=>'<div style="color:'+c.ink+'">'+c.name+' ×'+c.factor/100+'<br>'+c.weight/100+'%</div>').join('')+'</section>':''}
<div class="cards" id="cards">${list.map(v=>petCard(v,active)).join('')||'<div class="empty">'+(page===5?'还没有附魔宠物。每次孵化有 1.9% 的机会获得附魔。':page>=3?'还没有宠物，投出星蛋就能孵化。':page?'仓库是空的。院子满后，新宠物会自动入库。':'院子还没有宠物，投一颗蛋或从仓库放入吧！')+'</div>'}</div>
<footer>空格跳跃　Q 投蛋　M 锁定鼠标　O 设置　P 管理院子　U 升级哑铃　·　管理时游戏暂停，关闭网页不计收益。</footer>`;
$('cards').scrollTop=old;
$('close').onclick=()=>m.close();
$('limit').onchange=e=>{limitTo(Number(e.target.value));update('已调整出场上限')};
$('best').onclick=()=>{sortYard();update('已装备 '+g.yard.length+' 只，每秒 +'+fmt(income())+' 金币')};
m.querySelectorAll('[data-sell]').forEach(b=>b.onclick=()=>sale(+b.dataset.sell));
$('auto').onclick=()=>{g.auto=!g.auto;if(g.auto)sortYard();update(g.auto?'已自动安排最高收益阵容':'现在可以手动分配宠物')};
$('expand').onclick=()=>{if(!expand())return panel('还差 '+fmt(price-g.money)+' 金币',true);note(790);update('扩建成功！容量增加 5 只')};
if($('region'))$('region').onchange=e=>{region=Number(e.target.value);readBand=tier(region,g.power);panel()};
if($('readBand'))$('readBand').onchange=e=>{readBand=+e.target.value;panel()};
m.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>inspectPet(+b.dataset.view,$('cards').scrollTop));
m.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{page=+b.dataset.tab;panel()});
m.querySelectorAll('[data-move]').forEach(b=>b.onclick=()=>{let id=+b.dataset.move;let put=+b.dataset.dir===1;if(put&&g.yard.length>=g.limit)return panel('已达上限，请先移出宠物或调整上限',true);g.auto=false;if(!put)g.yard.splice(g.yard.indexOf(id),1);else g.yard.push(id);update('已切换为手动分配')});
function update(text){ui();panel(text,true)}
}

const showcase=new T.Scene(),lens=new T.PerspectiveCamera(33,1,.1,20),stand=group(showcase),display=group(showcase);showcase.add(new T.HemisphereLight(0xfffaff,0xc7d9ff,2.04),new T.DirectionalLight(0xfff3db,1.35),rim.clone());cyl(stand,0x24436c,0,-.099,0,1.12,.16);ring(stand,gold,0,-.01,0,1.06,.022);shade(stand,0,-.005,0,.59);
lens.position.set(0,1.52,4.59);lens.lookAt(0,.91,0);
let previewer=null,turn=0,dragging=null,opened=0;
function inspectPet(id,scroll){
 let v=kinds[id],m=$('modal');opened=performance.now();turn=.34;dragging=null;
 m.innerHTML=`<header><div><h2>${v.name}</h2><b>${world[v.w]}　·　${ranks[v.r]} Lv.${v.r+1}</b><button id="goBack">返回列表</button></div></header>
 <div style="background:radial-gradient(circle at 50% 55%,#${hue[v.w].toString(16).padStart(6,'0')}88,#ecf6ff 72%)" id="photo"></div>
 <div class="flex" style="padding:10px 18px"><button id="prev">‹ 上一只</button><span>单只 +${fmt(v.pay)} / 秒　此款拥有 ×${g.pets[id]}</span><button id="next">下一只 ›</button></div>
 <footer class="flex"><label>预览附魔　<select id="charmPick">${charms.map((c,i)=>'<option value="'+i+'" '+(i===v.enchant?'selected':'')+'>'+c.name+' ×'+c.factor/100+'　'+c.weight/100+'%</option>').join('')}</select></label><span>基础 ${fmt(kinds[v.base].pay)} × ${v.magic.factor/100} ＝ ${fmt(v.pay)} 金币 / 秒</span></footer>`;
 sharedPreview();
 let c=previewer.domElement;c.style.cssText='width:min(100%,50dvh);height:auto;margin:auto;cursor:grab;touch-action:none';$('photo').append(c);display.clear();pet(display,id);
 c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);dragging=e.clientX};c.onpointermove=e=>{if(dragging!==null){turn+=(e.clientX-dragging)*.013;dragging=e.clientX}};c.onlostpointercapture=()=>dragging=null;
 $('charmPick').onchange=e=>inspectPet(v.base+Number(e.target.value)*species.length,scroll);$('goBack').onclick=()=>{panel();$('cards').scrollTop=scroll};
 $('prev').onclick=()=>inspectPet(v.enchant*species.length+v.w*30+(v.s+29)%30,scroll);$('next').onclick=()=>inspectPet(v.enchant*species.length+v.w*30+(v.s+1)%30,scroll)
}

function dialog(reset){if(f)return;if(!reset)return manage();let m=$('modal');keys.clear();m.className="";m.innerHTML='<h2>重新开始？</h2><p>只重置当前玩家的星星、金币、力量、训练升级和全部 '+sum()+' 只宠物。此操作无法撤销。</p><button id="cancel">取消</button><button class="danger" id="erase">确认重置</button>';
$('cancel').onclick=()=>m.close();if(reset)$('erase').onclick=()=>{targetWorld=null;g={...fresh(),sound:g.sound,prefs:preferences()};dest=null;training=false;elapsed=progress=0;resetFeet();resetLook();ui();m.close();toast('已重新开始')};m.showModal()}
$('train').onclick=train;$('upgrade').onclick=buy;$('launch').onclick=launch;$('book').onclick=()=>dialog(false);$('store').onclick=()=>manage(3);$('reset').onclick=()=>dialog(true);
addEventListener('keydown',e=>{if($('portal').open||$('modal').open||e.metaKey||e.ctrlKey||e.altKey)return;let k=e.key.toLowerCase();if(k===' '||e.code==='Space'||k.startsWith('arrow'))e.preventDefault();if(f||e.repeat)return;unlock();keys.add(k);if(k===' '||e.code==='Space')jump();if(k==='q'||e.code==='KeyQ')launch();if(k==='m'||e.code==='KeyM')toggleLock();if(k==='o'||e.code==='KeyO')settings();if(k==='u')buy();if(k==='r')dialog(true);if(k==='e')eggView(destination());if(k==='f')resetLook();if(k==='p')dialog(false)});
addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));addEventListener('blur',()=>keys.clear());
let yaw=0,pitch=-.068,drag=null,walkTime=0,gear=-1,held=null;
let targetWorld=g.route??null;
const skins=[['流金',0,0xffe273],['冰河',5,0x27edff],['樱雨',15,0xff7cc9],['星云',35,0xab86ff],['极光',75,0x8effda]];
function selectTrail(){
 let html=skins.map(([title,n,tone],i)=>'<button data-trail="'+i+'" '+(g.hits<n?'disabled':'')+' style="border:2px solid #'+tone.toString(16)+'">'+((g.skin||0)===i?'✓ ':'')+title+(g.hits<n?' · '+n+' 星':'')+'</button>').join('');
 $('trails').innerHTML=html;
 $('trails').querySelectorAll('button').forEach(b=>b.onclick=()=>{g.skin=+b.dataset.trail;save();selectTrail()})
}

function destination(){return targetWorld===null?level():Math.min(level(),targetWorld)}
function flightPower(){return destination()===level()?g.power:need[destination()+1]-1}
function progressUI(){
 rememberPets();
 g.stars??=0;g.streak??=0;g.best??=0;g.hits??=0;
 $('account').textContent=user?user.name:'登录';
 const n=g.stars,w=destination(),caught=g.seen.slice(w*30,w*30+30).filter(Boolean).length;
 $('quest').innerHTML='<strong>✦ '+n+' / 15</strong>　'+(n<5?'5 星保底史诗':n<10?'10 星保底史诗':'15 星保底传说')+'<small>'+world[w]+'　'+caught+'/30　·　飞行尾迹'+'</small>';
 if(!f){meter(w,tier(w,flightPower()));if(w!==level())$('hint').textContent='回访 '+world[w]+'　·　按 E 切换世界'}
}
$('quest').onclick=()=>{
 if(f)return;
 keys.clear();dest=null;let m=$('modal');m.className='';
 m.innerHTML='<h2>✦ 逐星挑战</h2><p>每次孵化自动获得一颗星。第 5、10 颗星保底史诗，第 15 颗星保底传说，之后重新集星。</p><p>累计星星 '+g.hits+' 颗<br>收集进度 '+g.seen.filter(Boolean).length+' / '+species.length+'</p><h3>飞行尾迹 · 累计星星解锁</h3><div id="trails"></div><br><button id="routes">选择投蛋世界</button><button id="done">继续游戏</button>';m.showModal();
 selectTrail();$('done').onclick=()=>m.close();$('routes').onclick=()=>eggView(destination())
};
const fx=$('fx'),brush=fx.getContext('2d');
function sweep(from,to,duration){
 if(!g.sound||!ctx)return;
 let o=ctx.createOscillator(),a=ctx.createGain(),t=ctx.currentTime;o.type='triangle';o.frequency.setValueAtTime(from,t);o.frequency.exponentialRampToValueAtTime(to,t+duration);a.gain.setValueAtTime(.001,t);a.gain.linearRampToValueAtTime(.14,t+.045);a.gain.exponentialRampToValueAtTime(.001,t+duration);o.connect(a).connect(effectsBus);o.start(t);o.stop(t+duration)
}
function missionStart(){
 f.flash=-1;$('height').hidden=false;sweep(116,950,.55)
}
function rewardRoll(w,b){
 let id=roll(w,b),n=g.stars+1,r=n===15?4:n%5===0?3:0;
 if(kinds[id].r<r)id=w*30+6*r+Math.floor(Math.random()*6);
 g.hits++;g.stars=n%15;
 f.newPet=!g.seen[id];f.rarity=kinds[id].r;$('height').hidden=true;return enchantRoll(id)
}
function flightFX(t,end,y,velocity){
 const w=innerWidth,h=innerHeight,c=brush;
 if(fx.width!==w||fx.height!==h){fx.width=w;fx.height=h}
 c.clearRect(0,0,w,h);c.save();const u=t-end,k=0,fade=Math.min(1,t*3),v=Math.min(1,velocity/26);
 const x=w*.5,cy=h*.5,rad=Math.min(h,w),hatch=u>=0;
 c.translate(x,cy);
 if(hatch){
 const p=Math.min(1,u/.62),glow=c.createRadialGradient(0,0,0,0,0,rad*.69);
 glow.addColorStop(0,'#ffffff00');glow.addColorStop(.38,f.rarity>=3?'#ffda6460':'#9ffaff44');glow.addColorStop(1,'#ffffff00');c.fillStyle=glow;c.fillRect(-x,-cy,w,h);
 c.rotate(u*.21);
 for(let j=0;j<24;j++){c.rotate(Math.PI/12);c.fillStyle='rgba(255,254,197,'+(.21*(1-p*.77))+')';c.beginPath();c.moveTo(rad*.20,0);c.lineTo(w,-w*.055);c.lineTo(w,w*.07);c.fill()}
 c.fillStyle='rgba(255,252,219,'+Math.max(0,.27-u*2.34)+')';c.fillRect(-w,-h,2*w,h*2)
 }else{
 const light=k?'#ffdf57':g.skin?'#'+trailMat.color.getHexString():'#ffffff';
 for(let j=0;j<86;j++){
 let a=j*2.39996,r=(.27+((j*.731+t*(.25+v*.51+k*.49))%1)*.96)*rad,d=(.02+.14*v+.2*k)*rad*(.5+j%7/9);
 c.strokeStyle=j%5?light:'#96faff';c.globalAlpha=fade*(.14+.17*v+.25*k)*(j%5+1)/5;c.lineWidth=1+j%4;c.beginPath();c.moveTo(Math.sin(a)*r,Math.cos(a)*r);c.lineTo(Math.sin(a)*(r+d),Math.cos(a)*(r+d));c.stroke()
 }
 c.globalAlpha=1;
 if(k){c.fillStyle='rgba(255,204,44,'+k*.21+')';c.fillRect(-x,-cy,w,h)}
 let transition=Math.max(0,1-(t-f.flash)/.5);
 if(transition){c.globalAlpha=transition;c.fillStyle='#fff';c.shadowColor='#164d7a';c.shadowBlur=6;c.font='900 '+Math.min(34,w*.06)+'px system-ui';c.textAlign='center';c.fillText(world[Math.floor(f.last/3)],0,-h*.286)}
 }
 c.restore();
}
const fillLight=new T.DirectionalLight(0xffefdf,1.65);fillLight.position.set(-2,4,6);flight.add(fillLight);flight.add(fillLight.target);const chips=group(flight);
for(let i=0;i<28;i++)mesh(chips,'flake',()=>new T.TetrahedronGeometry(),i%3?ivory:gold,0,0,0,.3,.4,.12);
function impact(t,end){
 let u=t-end,k=0;
 chips.visible=u>=0&&u<1.2;
 if(chips.visible)chips.children.forEach((m,j)=>{
 let a=j*2.4,r=(2+u*8)*(1+.14*(j%5));m.position.set(Math.cos(a)*r,Math.sin(a)*r-6*u*u,-10+Math.sin(j)*2);m.rotation.set(j+u*8,u*10,j);m.scale.setScalar((1.2-u)*.32)
 });
 if(u<0){
 let wind=Math.min(1,t/.45),shake=Math.max(0,1+u/.35);
 egg.rotation.z+=shake*.21*Math.sin(t*57)+k*.25*Math.sin(t*21);egg.rotation.y+=wind*Math.PI*2+Math.PI*2*(1-k);
 egg.scale.multiplyScalar(1+.08*k+.13*shake);
 trailMat.color.setHex(k?0xffc52a:skins[g.skin||0][2]);
 if(g.skin===4&&!k)trailMat.color.setHSL((t*.52)%1,.95,.68);
 if(g.skin)trail.children.forEach((m,j)=>{let a=t*7+j*.63;m.position.x+=Math.cos(a)*Math.abs(egg.position.z)*.056;m.rotation.z=a;m.scale.x*=1.36});

 }else{
 let p=Math.min(1,u/.34);rewards[f.target].scale.setScalar(.12+.88*(1-(1-p)**3)+.13*Math.sin(p*Math.PI));rewards[f.target].position.y*=rewards[f.target].scale.x
 }
 cam.fov=68+7*k+Math.min(1,t/.25)*Math.max(0,1-t/1.45)*10;cam.updateProjectionMatrix()
}

const decorations=world.map((_,i)=>ornament(egg,i));decorations.forEach(d=>d.visible=false);
// Faces share their rigid geometry. Only eyes, wing hinges and the whole egg are posed.
function bobEgg(model,t,energy=1){
 const u=(t+.46)%4.217;
 for(let side of [-1,1]){
  const eye=model.getObjectByName('iris'+side);
  if(eye)eye.scale.y=u<.152?Math.max(.055,Math.abs(1-u/.076)):1;
  const wing=model.getObjectByName('pinion'+side);
  if(wing){
   wing.rotation.z=side*(.045+Math.sin(t*3.91)*.097*energy);
   wing.rotation.y=side*(.101+.133*Math.cos(t*3.91)*energy)
  }
 }
}
function setOrnament(i){
 const node=decorations[i];
 if(node.userData.finished)return;
 const was=node.visible;
 node.visible=true;
 bakeParts(node,'paint',1.11);node.userData.finished=true;
 node.visible=was
}
function displayEgg(obj,t){
 obj.position.y=.841+.045*Math.sin(t*2.3);
 obj.rotation.z=.032*Math.cos(t*1.9);
 bobEgg(obj,t,2.35)
}

function colorEgg(i){
 setOrnament(i);
 shell.material=eggPaint[i]??=paintEgg(i);
 decorations.forEach((d,j)=>d.visible=j===i);
 for(let j=0;j<2;j++){
  const hinge=pinions[j];
  if(hinge.userData.world===i)continue;
  hinge.clear();hinge.add(eggWing(i,j*2-1));hinge.userData.world=i
 }
}
function cloneEgg(i){colorEgg(i);let model=new T.Group();for(let q of egg.children)if(q.visible)model.add(q.clone());return model}
player.visible=false;scene.add(cam);cam.rotation.order='YXZ';
const hands=group(cam),palm=group(hands),weight=group(hands);
function glove(p,t){
 const hand=group(p);
 const stitch=0xffd783,honey=0xea8b38,leather=0x96432a,tan=0xffbc53,trim=0x163d55;
 // Padded flight glove, rolled sleeve, quilted cuff and enamel snap.
 const arm=group(hand,0,-.15,.081);
 arm.rotation.x=-.59;
 shape3(arm,'sleeve',()=>loft([[-.37,0],[-.34,.149],[-.28,.164],[-.21,.178],[-.168,.155],[-.128,.183],[-.01,.179],[.063,.148],[.093,.13],[.105,.001]],24),0x1d4057,0,0,0);
 ring(arm,trim,0,-.138,0,.161,.017);
 ring(arm,0x43b8a1,0,-.188,0,.166,.011);
 const cuff=group(hand,0,-.05,.01);cuff.rotation.x=-.12;
 cyl(cuff,0x146977,0,0,0,.18,.157,32);
 for(let j of [-1,1]){
  ring(cuff,0x0c394d,0,j*.069,0,.177,.015);
  ring(cuff,gold,0,j*.056,0,.177,.011)
 }
 for(let j=-6;j<=6;j++){
  const a=j*.228;
  let v=box(cuff,0x6ac7aa,.181*Math.sin(a),0,.181*Math.cos(a),.017,.066,.008);v.rotation.y=a;v.rotation.z=.32
 }
 const wrist=cabochon(cuff,-.052*t,0,.17,.07,0x136780,true);
 wrist.rotation.y=-t*.28;
 form(hand,'bread',leather,0,.063,0,.173,.121,.154);
 form(hand,'paw',honey,0,.094,-.009,.184,.127,.158);
 for(let j=0;j<4;j++){
  let f=group(hand,t*(j-1.5)*.076,.144,.081-j*.005);
  f.rotation.x=-.52+.046*j;
  f.rotation.z=t*(1.5-j)*.078;
  form(f,'bread',j%2?tan:0xffb44b,0,0,0,.054,.102-.009*Math.abs(j-1),.069);
  const seam=ring(f,leather,0,.012,0,.052,.0022);seam.scale.set(1,1,1.248);
  form(f,'paw',stitch,0,-.022,.059,.031,.038,.01)
 }
 form(hand,'paw',tan,-t*.152,.115,.034,.077,.127,.088,t*.55);
 shape3(hand,'glove-stitch',()=>stroke3([[-.13,.034,.098],[-.061,.039,.141],[.067,.042,.143],[.132,.052,.109]],.005,5,12),stitch,0,0,0);
 bakeParts(hand,'paint',2.2);
 return hand
}

let mainHand=glove(palm,1);mainHand.position.set(0,-.399,.004);
let weightBar=bar.clone();weightBar.scale.setScalar(.58);weight.add(weightBar);weightBar.position.set(0,0,0);
for(let t of [-1,1])glove(weight,t).position.set(t*.245,-.126,.01);
let shownLevel=0;
function updateWeight(){
 const n=dumbbellLevel();if(n===shownLevel)return;shownLevel=n;
 const tier=(n-1)%10,cycle=Math.floor((n-1)/10);
 const accent=[0xd8894e,0x19c6ea,0xff6087,0x30df95,0xaf75ff,0xff6a1c,0x8aeefe,0xffb900,0x7581ff,0xff4242][tier];
 const bodyColor=[0x43354a,0x19477e,0x802449,0x136154,0x47296e,0x6c2420,0x285492,0x95511c,0x282357,0x502248][tier];
 const bevel=[12,18,8,6,10,7,6,16,9,12][tier];
 const trim=cycle%3===0?0xffebbe:cycle%3===1?0xc7fbff:0xffda37;
 for(const a of [bar,weightBar])for(const child of a.children){
  if(child.isInstancedMesh)child.dispose();
  if(a===bar&&child.name==='studio-paint')child.geometry.dispose()
 }
 bar.clear();
 const axle=(c,x,r,width,k=32)=>{const m=cyl(bar,c,x,0,0,r,width,k);m.rotation.z=Math.PI/2;return m};
 axle(0xcedfea,0,.085,2.07);
 for(let j=-6;j<=6;j++)axle(j%2?bodyColor:accent,j*.071,.099,.064,14);
 for(const dir of [-1,1]){
  const count=1+(n-1)%3;
  axle(trim,dir*.54,.195,.083);
  for(let j=0;j<count;j++){
   let width=.42/count,x=dir*(.588+width*(j+.5)),radius=.325+tier*.013+.016*(cycle%4)-.044*j;
   axle(bodyColor,x,radius,width*.94,bevel);
   axle(accent,x,radius+.012,width*.34,bevel);
   axle(trim,x+dir*width*.36,radius+.004,.012,bevel);
  }
  axle(accent,dir*1.022,.226,.068,bevel);axle(bodyColor,dir*1.067,.161,.048,bevel);
  axle(trim,dir*1.106,.09,.053,6);
  if(n>=4)for(let j=0;j<bevel;j++){
   let a=(j+.5)*Math.PI*2/bevel,r=.329+tier*.013+.016*(cycle%4);
   const pos=[dir*(.588+.21/count),Math.cos(a)*r,Math.sin(a)*r];
   if(tier===4||tier===6||tier===9)mesh(bar,'oct',()=>new T.OctahedronGeometry(),trim,...pos,.047,.086,.047).rotation.x=a;
   else ball(bar,j%2?accent:trim,...pos,.027+.005*(cycle%4))
  }
  for(let j=0;j<cycle%5;j++)axle(j%2?trim:accent,dir*(.3+j*.05),.117,.024);
 }
 gripDetails(bar,n,accent,bodyColor,trim,.325+tier*.013+.016*(cycle%4));
 weightBar.clear();
 for(let obj of bar.children)weightBar.add(obj.clone());
 combine(bar,bar.children);combine(weightBar,weightBar.children);
 weightBar.visible=true;weightBar.rotation.y=.13;
}

function fitHand(){
 const i=destination();
 if(i!==gear){gear=i;if(held){palm.remove(held);held.traverse(m=>{if(m.isInstancedMesh)m.dispose()})}held=cloneEgg(i);held.scale.setScalar(.229);palm.add(held)}
}
const farTrees=group(sky);
for(let j=0;j<12;j++){let angle=(j+.42)*Math.PI/6,d=20+rand()*13;let x=d*Math.sin(angle),z=d*Math.cos(angle);let isle=island(farTrees,x,rand()*6-3,z,1.06+rand()*.77);tree(isle,0,0,0,1,j%2?'pine':'fruit');cloud(farTrees,x,-4.5,z,1.67)}
for(let i=0;i<32;i++){let a=i*2.4;cloud(sky,24*Math.sin(a),rand()*13-5,24*Math.cos(a),.62+rand()*1.26)}
function firstCam(dt){if(follow){let t=dt*preferences().sensitivity/100;rotateView(edgeX*t*2.25,edgeY*t*1.45)}
 if(keys.has('j'))yaw+=1.8*dt;if(keys.has('l'))yaw-=1.8*dt;
 if(moving&&!inAir)walkTime+=dt*10;
 cam.position.set(player.position.x,1.79+player.position.y-.085*Math.sin(Math.PI*landing/.19)+(moving&&!inAir?.038*Math.sin(walkTime):.009*Math.sin(now*1.9)),player.position.z);
 cam.rotation.set(pitch,yaw,0,'YXZ');
 fitHand();if(!training){bobEgg(held,now);held.rotation.z=.033*Math.sin(now*1.65);held.rotation.y=.098*Math.sin(now*1.257)}held.visible=true;hands.visible=true;palm.visible=!training;weight.visible=training;
 let scale=Math.min(1,cam.aspect/.97);hands.scale.set(scale,scale,1);
 palm.position.set(.53*Math.min(cam.aspect,1.88)/scale+.012*Math.sin(walkTime),-.362+handLift-.013*Math.cos(now*2.1)+(moving&&!inAir?.018*Math.sin(walkTime):0),-1.41);
 palm.rotation.set(.025,-.31+.087*Math.sin(now*1.1),-.103);
 weight.position.set(0,-.595+handLift+.115*Math.sin(now*6.6),-1.23);
 cam.updateMatrixWorld();
 for(let [o,e] of tags){let pt=o.getWorldPosition(new V()).project(cam);e.hidden=pt.z>=1||pt.z<0||Math.abs(pt.x)>.87||Math.abs(pt.y)>.72||e===gymTag&&training||e===shopTag&&!coin.visible;
 if(!e.hidden){const tx=Math.round((pt.x+1)*innerWidth*.5),ty=Math.round((1-pt.y)*innerHeight*.5);
 const tr='translate3d('+tx+'px,'+ty+'px,0) translate(-50%,-100%)';if(e.style.transform!==tr)e.style.transform=tr}}
}
function resetLook(){pitch=-.068;yaw=0;drag=null}
const canvas=renderer.domElement;
const gravity=21,launchSpeedY=8.3;
let speedY=0,inAir=false,landing=0,handLift=0;
function resetFeet(){
 speedY=landing=handLift=0;inAir=false;
 player.position.set(0,.07,6.72)
}
function jump(){
 if(inAir||f||$('modal').open||$('portal').open)return;
 inAir=true;speedY=launchSpeedY;landing=0;
 sweep(165,340,.13)
}
function vertical(dt,ground){
 const p=player.position;
 landing=Math.max(0,landing-dt);
 if(!inAir&&p.y>ground+.001)inAir=true;
 if(inAir){
  p.y+=speedY*dt-.5*gravity*dt*dt;
  speedY-=gravity*dt;
  if(p.y<=ground&&speedY<=0){
   p.y=ground;landing=speedY<-5?.19:.09;
   if(speedY<-5)sweep(110,42,.09);
   speedY=0;inAir=false
  }else p.y=Math.max(ground,p.y)
 }else p.y=ground;
 handLift+=(-.012*speedY-handLift)*(1-Math.exp(-dt*15))
}
function padFloor(){
 const {x,z}=player.position;
 return Math.hypot(Math.abs(x)-4.27,z-2.51)<1.68?.31:.07
}
let follow=false,requesting=false,edgeX=0,edgeY=0;
function locked(){return document.pointerLockElement===canvas}
function looking(){return locked()||follow}
function updateLock(){
 drag=null;edgeX=edgeY=0;
 document.body.classList.toggle('locked',looking());
 $('lock').textContent=looking()?'解锁 Esc':'锁定鼠标 M';
 $('guide').textContent='WASD 移动　空格跳跃　'+(locked()?'鼠标已锁定':follow?'鼠标跟随 · 靠边转向':'拖动转向')
}
function releaseMouse(){
 drag=null;follow=requesting=false;
 if(locked())document.exitPointerLock();
 updateLock()
}
function lockFailed(){
 if(!requesting||locked())return;
 requesting=false;
 if($('modal').open||$('portal').open)return;
 follow=true;updateLock();toast('浏览器未锁定 · 已启用鼠标跟随 · Esc 退出')
}
async function toggleLock(){
 if(looking()||requesting)return releaseMouse();
 if(f||$('modal').open||$('portal').open)return;
 drag=null;requesting=true;
 try{await canvas.requestPointerLock()}catch{lockFailed()}
}
$('lock').onclick=toggleLock;
document.addEventListener('pointerlockerror',lockFailed);
document.addEventListener('pointerlockchange',()=>{
 follow=requesting=false;
 if(locked()&&($('modal').open||$('portal').open))return releaseMouse();
 updateLock();if(locked())toast('已锁定鼠标 · Esc 解锁')
});
function sensitivityFor(backup){return (backup?.0048:.00245)*preferences().sensitivity/100}
function settings(){
 if(f||$('portal').open||$('modal').open)return;
 unlock();keys.clear();dest=null;
 const light=follow,m=$('modal'),p=preferences();releaseMouse();
 m.className='options';
 m.innerHTML=`<header><h2>游戏设置</h2><button id="doneSettings">完成 ×</button></header>
 <section>
 <label for="sensitivity">鼠标锁定灵敏度 <output id="sensitivityValue"></output></label>
 <input type="range" id="sensitivity" min="25" max="400" step="5">
 <div class="ends"><span>慢　0.25×</span><span>原速度 1×</span><span>快　4×</span></div>
 <div id="tryLook">按住这里拖动，试试转向速度</div>
 <div class="videoSettings"><label>画质<select id="graphics"><option value="auto">自动</option><option value="speed">流畅</option><option value="detail">高清</option></select></label><button id="showFps"></button></div><button id="visitStudio">✦　打开星蛋收藏馆</button><h3>声音</h3>
 <label for="music">背景音乐 · 云上漫步 <output id="musicValue"></output></label>
 <input type="range" id="music" min="0" max="100">
 <label for="effects">游戏音效 <output id="effectsValue"></output></label>
 <input type="range" id="effects" min="0" max="100">
 <div class="ends"><button id="defaults">恢复默认</button><button id="listen">试听音效 ♪</button></div>
 <small>音量调到 0 即静音。设置随当前玩家自动保存。</small></section>`;
 function refresh(){
  $('graphics').value=quality();$('showFps').textContent=p.showFps?'帧率显示 开':'帧率显示 关';
  for(let id of Object.keys(defaults)){
   $(id).value=p[id];
   $(id+'Value').textContent=id==='sensitivity'?(p[id]/100).toFixed(2)+'×':p[id]+'%';
   $(id).style.setProperty('--percent',(p[id]-Number($(id).min))/($(id).max-$(id).min)*100+'%')
  }
 }
 function apply(){g.sound=p.effects>0;refresh();mix()}
 for(let id of Object.keys(defaults)){
  $(id).oninput=e=>{p[id]=Number(e.target.value);apply()};
  $(id).onchange=()=>{save();if(id==='effects')note(659,.19)}
 }
 $('defaults').onclick=()=>{Object.assign(p,defaults,{graphics:'auto',showFps:false});applyGraphics(true);$('fps').hidden=true;apply();save()};
 $('visitStudio').onclick=()=>showMuseum(true,destination());
 $('graphics').onchange=e=>{p.graphics=e.target.value;applyGraphics(true);save()};
 $('showFps').onclick=()=>{p.showFps=!p.showFps;$('fps').hidden=!p.showFps;refresh();save()};
 $('listen').onclick=()=>{note(523,.24);note(659,.26,.13);note(784,.32,.26)};
 let area=$('tryLook'),last;
 area.onpointerdown=e=>{last=[e.clientX,e.clientY];area.setPointerCapture(e.pointerId)};
 area.onpointermove=e=>{
  if(!last||!area.hasPointerCapture(e.pointerId))return;
  const factor=sensitivityFor(light);
  rotateView((e.clientX-last[0])*factor,(e.clientY-last[1])*factor);last=[e.clientX,e.clientY];firstCam(0)
 };
 area.onlostpointercapture=()=>last=null;
 $('doneSettings').onclick=()=>m.close();
 m.addEventListener('close',()=>{save();m.className='';m.innerHTML=''}, {once:true});
 refresh();m.showModal()
}
$('audio').onclick=settings;

function rotateView(dx,dy){
 yaw-=dx;pitch=T.MathUtils.clamp(pitch-dy,-1.29,1.37)
}
document.addEventListener('mousemove',e=>{
 if(!looking()||f||$('modal').open||$('portal').open)return;
 if(follow){
 edgeX=e.clientX<24?-1:e.clientX>innerWidth-24?1:0;
 edgeY=e.clientY<18?-1:e.clientY>innerHeight-18?1:0;
 if(e.target.closest('button,select,input')){edgeX=edgeY=0;return}
 }
 const sensitivity=sensitivityFor(follow);
 rotateView(e.movementX*sensitivity,e.movementY*sensitivity)
});
document.addEventListener('mouseleave',()=>{edgeX=edgeY=0});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&looking())releaseMouse()});
for(const d of [$('modal'),$('portal')]){
 new MutationObserver(()=>{if(d.open){keys.clear();releaseMouse()}}).observe(d,{attributes:true,attributeFilter:['open']})
}
addEventListener('blur',releaseMouse);

canvas.onpointerdown=e=>{if(f||$('modal').open||e.button!==0)return;if(looking())return interact(0,0);drag={x:e.clientX,y:e.clientY,yaw,pitch,id:e.pointerId,moved:false};canvas.setPointerCapture(e.pointerId)};
canvas.onpointermove=e=>{if(!drag||drag.id!==e.pointerId||f)return;let dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dx)+Math.abs(dy)>4)drag.moved=true;
 if(drag.moved){yaw=drag.yaw-dx*.005;pitch=T.MathUtils.clamp(drag.pitch-dy*.004,-1.29,1.37)}};
canvas.onpointercancel=()=>drag=null;
canvas.onpointerup=e=>{
 if(!drag||drag.moved||f){drag=null;return}drag=null;
 interact(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2)
};
function interact(x,y){
 let ray=new T.Raycaster(),p=new V();ray.setFromCamera(new T.Vector2(x,y),cam);
 if(palm.visible&&ray.intersectObject(held,true).length)return eggView(destination());
 for(let [j,m] of petModels.entries())if(ray.intersectObject(m.model,true).length){manage();inspectPet(g.yard[j],0);return}
 if(ray.intersectObject(yard,true).length)return dialog(false);if(ray.intersectObject(gym,true).length)return train();if(ray.intersectObject(shop,true).length)return buy();
 if(ray.ray.intersectPlane(new T.Plane(new V(0,1,0),0),p)){p.z=T.MathUtils.clamp(p.z,.8,7.2);p.x=T.MathUtils.clamp(p.x,-6.45,6.45);if(p.length()>7.3)p.setLength(7.3);dest=p}
};
function eggView(i){
 if(f)return;keys.clear();dest=null;let m=$('modal');opened=performance.now();turn=.12;dragging=null;m.className='manage';
 m.innerHTML=`<header><div><h2>${eggNames[i]}蛋</h2><b>${world[i]} · ${i+1} / ${world.length}</b><select id="journey" aria-label="预览世界">${world.map((name,j)=>'<option value="'+j+'" '+(i===j?'selected':'')+'>'+(j+1)+' · '+name+(j>level()?'  🔒':'')+'</option>').join('')}</select><button id="choose" ${i>level()?"disabled":""}>${i>level()?"尚未解锁":i===level()?"跟随最高世界":"选定此世界"}</button><button id="backEgg">返回游戏</button></div></header><div id="photo" style="background:radial-gradient(circle,#${hue[i].toString(16).padStart(6,'0')}72,#edf7ff 74%)"></div><div class="flex" style="padding:12px"><button id="lastEgg">‹ 上一颗</button><span>拖动旋转 · ${fmt(need[i])} 力量</span><button id="nextEgg">下一颗 ›</button></div>`;
 sharedPreview();
 let c=previewer.domElement;c.style.cssText='width:min(100%,53dvh);margin:auto;touch-action:none;cursor:grab';$('photo').append(c);display.clear();
 let obj=cloneEgg(i);display.add(obj);obj.position.y=.84;
 const eggBounds=new T.Box3().setFromObject(obj);
 obj.scale.setScalar(Math.min(.652,2.19/(eggBounds.max.y-eggBounds.min.y)));
 obj.userData.pose=u=>displayEgg(obj,u);
 c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);dragging=e.clientX};c.onpointermove=e=>{if(dragging!==null){turn+=(e.clientX-dragging)*.013;dragging=e.clientX}};c.onlostpointercapture=()=>dragging=null;
 $('journey').onchange=e=>eggView(+e.target.value);$('choose').onclick=()=>{targetWorld=i===level()?null:i;ui();m.close();toast('目标 · '+world[i])};$('lastEgg').onclick=()=>eggView((i+world.length-1)%world.length);$('nextEgg').onclick=()=>eggView((i+1)%world.length);$('backEgg').onclick=()=>m.close();if(!m.open)m.showModal()
}
$('eggs').onclick=()=>eggView(destination());$('front').onclick=resetLook;
function launchView(t,y,velocity,step,end){flightDust.position.y=-y*.08%12;
 const elapsed=Math.min(1,t/.51),ease=elapsed*elapsed*(3-2*elapsed),w=Math.max(0,Math.floor(step/3)),hatch=t>=end;
 cam.rotation.set(pitch+(1.34-pitch)*ease,yaw,0,'YXZ');
 cam.updateMatrixWorld();flight.position.copy(cam.position);flight.quaternion.copy(cam.quaternion);
 home.visible=elapsed<1;sky.visible=t<.37;hands.visible=t<.27;palm.visible=true;weight.visible=false;held.visible=false;
 palm.position.y=-.35+.34*Math.sin(Math.min(1,t/.27)*Math.PI)-.53*Math.min(1,t/.27)**2;
 let z=Math.min(18,1.41+1.28*Math.max(0,y-2.4)**.8),a=(y-2.4)/(f.path.peak-2.4),x0=.53*Math.min(cam.aspect,1.88);
 egg.position.set(x0*(1-ease)+z*.115*Math.sin(t*4)*Math.sin(Math.PI*a),-.362*(1-ease)+z*.173*Math.sin(Math.PI*a),-z);
 egg.scale.setScalar(z*Math.min(.172,.185*cam.aspect)*(1+.44*(1-Math.exp(-.02*(step+1)))-.43*Math.sin(Math.PI*a)));egg.rotation.set(-.16*Math.sin(t*4),-.31*(1-ease)+Math.sin(t*2)*.14,.15*Math.sin(t*6));
 levels.forEach((l,j)=>{l.visible=j===w;if(!l.visible)return;l.scale.setScalar(1.37);l.position.set(0,2.4-(y-10-j*15)*.85,-16);l.rotation.y=.052*Math.sin(t*2)});
 pinions.forEach((p,j)=>p.rotation.z=(j?1:-1)*(.12+.29*Math.sin(t*13)));
 trail.visible=!hatch;trail.children.forEach((p,j)=>{let k=(t*1.45+j/21)%1;p.position.set(egg.position.x+Math.sin(j*2.4+t*8)*z*.051*(1+k),egg.position.y-z*(.127+.39*k),-z-.25);p.scale.set(z*.024*(1-k),z*.071*(1-k),z*.02)});
 fluffs.forEach((p,j)=>{p.position.y=((j*6.7-y*.72+640)%32)-16;p.visible=elapsed>.6&&step<10});
 let u=t-end;spark.forEach((q,j)=>{let theta=j*2.4,dist=hatch?.31+u*(2+j%7):3.4+j%8;
 q.position.set(Math.sin(theta)*dist,hatch?u*(4+j%7)-5*u*u:((j*.67-y*.9+720)%18)-9,egg.position.z-3+Math.cos(theta)*dist*.191);q.rotation.set(t*3,j,t*4);q.scale.y=hatch?.18:.09+velocity*.006});
}

const leafShape=new T.IcosahedronGeometry(1,0);
let artSeed=35176;
const dice=()=>((artSeed=artSeed*16807%2147483647)/2147483647);
const grain=surface(512,(c,s)=>{
 c.fillStyle='#f6d8a8';c.fillRect(0,0,s,s);
 for(let j=0;j<115;j++){
  c.strokeStyle=j%3?'#8b491d28':'#fffdda55';c.lineWidth=1+dice()*3;
  let y=dice()*s;c.beginPath();c.moveTo(-3,y);
  c.bezierCurveTo(130,y+dice()*33,315,y-19,520,y);c.stroke()
 }
 for(let j=0;j<7;j++){
  let x=dice()*s,y=dice()*s;
  for(let k=1;k<=4;k++){c.beginPath();c.ellipse(x,y,k*7,k*2.6,.06,0,7);c.strokeStyle='#86432545';c.stroke()}
 }
});
const cedar=new T.MeshStandardMaterial({map:grain,color:0xb56842,roughness:.75});
const pane=surface(512,(c,s)=>{
 let grad=c.createLinearGradient(0,0,60,s);
 grad.addColorStop(0,'#204374');grad.addColorStop(.5,'#4389b4');grad.addColorStop(.71,'#ffad62');grad.addColorStop(1,'#ffe7a3');
 c.fillStyle=grad;c.fillRect(0,0,s,s);
 for(let j=0;j<22;j++){let x=dice()*s;c.fillStyle='#3d596b55';c.beginPath();c.moveTo(x-46,380);c.lineTo(x,325-dice()*73);c.lineTo(x+40,376);c.fill()}
 for(let t of [-1,1]){
  c.save();c.translate(t<0?0:s,0);c.scale(-t,1);
  c.fillStyle='#ffeebaa0';c.beginPath();c.moveTo(0,0);c.lineTo(146,0);c.quadraticCurveTo(130,191,41,337);c.lineTo(94,512);c.lineTo(0,512);c.fill();c.restore()
 }
 c.rotate(.46);c.fillStyle='#e6ffff36';for(let x of [120,164,476])c.fillRect(x,-270,x===164?10:34,950);
});
const glass=new T.MeshBasicMaterial({map:pane});
house.children.forEach(m=>{
 if(m.material?.color.getHex()===0x80ddeb)m.material=glass;
 else if(m.material?.color.getHex()===wood)m.material=cedar
});
const roofMap=surface(1024,(c,s)=>{
 c.fillStyle='#712f30';c.fillRect(0,0,s,s);
 for(let j=7;j>=-1;j--)for(let k=-1;k<14;k++){
  const x=(k+(j%2)*.5)*s/13,y=j*s/7-12;
  c.save();c.translate(x,y);c.beginPath();c.moveTo(0,0);c.lineTo(78,0);c.lineTo(78,152);c.quadraticCurveTo(75,187,39,188);c.quadraticCurveTo(2,187,0,152);c.closePath();
  const g=c.createLinearGradient(0,0,12,188);
  g.addColorStop(.12,'#692834');g.addColorStop(.44,['#cb4437','#b83b3b','#d85540'][Math.floor(dice()*3)]);g.addColorStop(.958,['#ef7250','#ee6944','#f58555'][Math.floor(dice()*3)]);g.addColorStop(1,'#ffb869');
  c.fillStyle=g;c.shadowColor='#491825';c.shadowBlur=9;c.shadowOffsetY=11;c.fill();c.shadowColor='transparent';c.clip();
  for(let n=0;n<14;n++){c.fillStyle=n%2?'#671c2013':'#ffd58f1b';c.fillRect(dice()*78,dice()*120,1+dice()*3,dice()*93)}
  c.restore()
 }
});
const tiles=new T.MeshStandardMaterial({map:roofMap,bumpMap:roofMap,bumpScale:.035,roughness:.82});
for(let d of [-1,1]){
 const roof=new T.Mesh(new T.PlaneGeometry(8.69,3.14),tiles);
 roof.position.set(0,3.998,d*1.322);roof.rotation.order='YXZ';roof.rotation.set(-.941,d===1?0:Math.PI,0);house.add(roof);
}
const brass=0xffbf39,trimOak=0x763f36,creamWood=0xffe4a3;
const dial=surface(512,(c,s)=>{
 c.translate(256,256);let g=c.createRadialGradient(0,-60,6,0,0,250);g.addColorStop(0,'#339d9b');g.addColorStop(1,'#10394e');c.fillStyle=g;c.fillRect(-256,-256,512,512);
 for(let j=0;j<60;j++){c.rotate(Math.PI/30);c.fillStyle=j%5?'#94cabe':'#ffe791';c.fillRect(j%5?-2:-5,-229,j%5?4:10,j%5?10:27)}
 c.fillStyle='#fffbeb';c.beginPath();c.moveTo(0,-166);c.bezierCurveTo(-94,-166,-193,142,0,142);c.bezierCurveTo(193,142,94,-166,0,-166);c.fill();
 c.fillStyle='#ffae22';c.beginPath();for(let j=0;j<10;j++){let a=j*Math.PI/5,r=j%2?40:87;c.lineTo(Math.sin(a)*r,12-Math.cos(a)*r)}c.closePath();c.fill()
});
const emblem=new T.Mesh(new T.CircleGeometry(.505,64),new T.MeshBasicMaterial({map:dial}));
emblem.position.set(0,3.65,2.383);house.add(emblem);
for(let [r,k,c,z] of [[.54,.065,brass,2.348],[.65,.076,trimOak,2.3],[.748,.039,creamWood,2.258]]){
 let bezel=ring(house,c,0,3.65,z,r,k);bezel.rotation.x=0
}
cyl(house,trimOak,0,3.65,2.204,.762,.212,48).rotation.x=Math.PI/2;
for(let t of [-1,1]){
 for(let i=0;i<4;i++)ball(house,i===3?brass:ivory,t*(.94-.051*i),3.914-.176*i,2.166+.018*i,.483-.057*i,.104,.078,t*.24);
 for(let j=0;j<12;j++){
  let x=(1.25+j*.244)*t,y=2.82-.24*Math.sin(j*Math.PI/11);
  ball(house,j%2?0x269461:0x68b747,x,y,2.056,.209,.124,.128).rotation.z=.28*Math.sin(j);
  if(j%2)ball(house,j%4===1?0xffaa4e:0xff7f97,x,y-.049,2.164,.082)
 }
 for(let j=0;j<6;j++){
  let x=t*(1.39+j*.441),y=2.709-.255*Math.sin(j*.59);
  cyl(house,brass,x,y-.16,2.133,.028,.242,7);
  ball(house,0xffce65,x,y-.259,2.136,.066,.096,.064)
 }
 for(let j=0;j<3;j++)box(house,trimOak,t*3.71,1.01+j*.53,1.804,.185,.094,.14);
 for(let j=0;j<4;j++){
  let x=t*(.9+.23*j);
  box(house,0xd19b5d,x,3.041,2.32,.131,.21,.183).rotation.z=.3*t
 }
 for(let j=0;j<9;j++){
  let x=t*(.91+j*.361);
  box(house,j%2?0xd48a58:0xb76546,x,.49,1.696,.342,.152,.082)
 }
 for(let j=0;j<4;j++)box(house,creamWood,t*.657,.31+j*.48,1.974,.043,.35,.052);
}
for(let j=0;j<4;j++)for(let k=0;k<3;k++)box(house,j%2===k%2?0xbb6044:0xd37b58,2.44+.26*k,4.435+j*.146,-.196,.242,.137,.09);
const flare=surface(128,(c,s)=>{
 let grad=c.createRadialGradient(64,64,0,64,64,64);grad.addColorStop(0,'rgba(255,255,201,.98)');grad.addColorStop(.28,'rgba(255,188,64,.39)');grad.addColorStop(1,'rgba(251,148,37,0)');c.fillStyle=grad;c.fillRect(0,0,s,s)
});
function glowAt(parent,x,y,z,size,opacity){
 let glow=new T.Sprite(new T.SpriteMaterial({map:flare,transparent:true,opacity,blending:T.AdditiveBlending,depthWrite:false}));glow.scale.setScalar(size);glow.position.set(x,y,z);parent.add(glow)
}
for(let t of [-1,1])glowAt(house,1.187*t,1.868,2.277,1.12,.69);
const softSpot=surface(128,(c,s)=>{
 let g=c.createRadialGradient(64,64,2,64,64,64);g.addColorStop(0,'#ffffffef');g.addColorStop(.57,'#ffffff7f');g.addColorStop(1,'#ffffff00');c.fillStyle=g;c.fillRect(0,0,s,s)
});
const contact=new T.MeshBasicMaterial({map:softSpot,color:0x183449,transparent:true,depthWrite:false,opacity:.49});
const spotPlane=new T.PlaneGeometry(2,2);
function grounded(p,x,y,z,w,h){
 const m=new T.Mesh(spotPlane,contact);m.rotation.x=-Math.PI/2;m.scale.set(w,h,1);m.position.set(x,y,z);p.add(m);return m
}
for(let a of [-1,1]){
 grounded(home,a*4.27,.012,2.51,2.3,2.15);grounded(home,a*6,.017,-.3,2.44,2.168);
 for(let j=0;j<6;j++)grounded(yard,a*(j+.25)*.97,.048,-1.45,1.05,.61)
}
grounded(home,0,.013,3.54,2.28,2.18);
const seal=surface(1024,(c,s)=>{
 c.translate(s/2,s/2);
 const g=c.createRadialGradient(0,0,0,0,0,511);g.addColorStop(0,'#fff4ae');g.addColorStop(.73,'#ffc768');g.addColorStop(.75,'#dc9448');g.addColorStop(.78,'#ffdb82');g.addColorStop(.88,'#dda153');g.addColorStop(1,'#90553d');
 c.fillStyle=g;c.fillRect(-512,-512,1024,1024);
 for(let j=0;j<48;j++){c.rotate(Math.PI/24);c.fillStyle='#fff9cb';c.beginPath();c.moveTo(0,397);c.lineTo(j%4?6:18,419);c.lineTo(0,438);c.lineTo(j%4?-6:-18,419);c.fill()}
 c.strokeStyle='#e5a351';c.lineWidth=16;c.beginPath();for(let j=0;j<10;j++){let t=j*Math.PI/5,r=j%2?121:247;c.lineTo(Math.sin(t)*r,-Math.cos(t)*r)}c.closePath();c.stroke()
});
const disk=new T.Mesh(new T.CircleGeometry(1.83,72),new T.MeshStandardMaterial({map:seal,roughness:.82}));disk.rotation.x=-Math.PI/2;disk.position.set(0,.054,3.54);home.add(disk);
const wild=group(home),bladeMatrices=[],bloomMatrices=[],buds=[];
function plantAt(list,color,x,y,z,w,h,d,angle,lean=0){
 list.push([new T.Color(color),new T.Matrix4().compose(new V(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(.05,angle,lean,'YXZ')),new V(w,h,d))])
}
for(let j=0;j<850;j++){
 const a=dice()*Math.PI*2,r=2.16+dice()*6.03,x=Math.sin(a)*r,z=Math.cos(a)*r;
 if(z<.36&&Math.abs(x)<5.62||Math.hypot(x,z-3.54)<2.045||Math.hypot(Math.abs(x)-4.27,z-2.51)<1.8||z>5&&Math.abs(x)<1.25)continue;
 const h=.06+dice()*.11;
 for(let k=0;k<5;k++)plantAt(bladeMatrices,[0x458946,0x60b444,0x88c94a,0xb3df4c,0x469d52][k],x+.054*Math.cos(k*1.28),h*.45,z+.047*Math.sin(k*1.28),.017,h,.027,k*1.28,.32+k*.179);
 if(j%4===1&&z<5.6){
  let height=h+.07+dice()*.147;
  plantAt(bladeMatrices,0x388446,x,height*.5,z,.013,height*.57,.012,0);
  if(j%3===0){
   for(let k=0;k<6;k++)plantAt(buds,k<3?0x8658dc:0xc986f9,x+.029*Math.cos(k*2.4),height+k*.032,z+.028*Math.sin(k*2.4),.044-k*.003,.054,.043,0)
  }else{
   for(let k=0;k<6;k++){let u=k*Math.PI/3;plantAt(bloomMatrices,[ivory,0xff8274,0xffc82a,0xff9dc0][j%7%4],x+.064*Math.cos(u),height,z+.064*Math.sin(u),.06,.029,.042,-u,.32)}
   plantAt(buds,0xffae2c,x,height+.023,z,.048,.043,.048,0)
  }
 }
}
const windClock={value:0};
function meadow(parts,geometry,wind){
 const mat=new T.MeshLambertMaterial();
 mat.onBeforeCompile=s=>{
  s.uniforms.gardenTime=windClock;
  s.vertexShader='uniform float gardenTime;\n'+s.vertexShader.replace('#include <project_vertex>',`
    vec4 mvPosition=instanceMatrix*vec4(transformed,1.);
    mvPosition.x+=mvPosition.y*.17*sin(gardenTime*1.7+mvPosition.z*.98+mvPosition.x*1.74);
    mvPosition=modelViewMatrix*mvPosition;
    gl_Position=projectionMatrix*mvPosition;`)
 };
 const m=new T.InstancedMesh(geometry,mat,parts.length);
 parts.forEach(([c,matrix],j)=>{m.setColorAt(j,c);m.setMatrixAt(j,matrix)});
 wild.add(m)
}
meadow(bladeMatrices,new T.ConeGeometry(1,2,4));meadow(buds,new T.IcosahedronGeometry(1,0));meadow(bloomMatrices,new T.SphereGeometry(1,7,4));
const skyDome=new T.Mesh(new T.SphereGeometry(108,48,24),new T.ShaderMaterial({
 side:T.BackSide,depthWrite:false,
 vertexShader:'varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 dir;
 void main(){
  vec3 n=normalize(dir);
  float light=max(0.,dot(n,normalize(vec3(-.69,.54,-1.))));
  vec3 color=mix(vec3(.86,.97,1.),vec3(.15,.63,.99),smoothstep(-.13,.64,n.y));
  color=mix(color,vec3(.075,.32,.76),smoothstep(.55,1.,n.y));
  color+=vec3(.33,.23,.09)*pow(light,10.)+vec3(.38,.31,.14)*pow(light,180.)+vec3(.43,.39,.18)*smoothstep(.997,.9976,light);
  gl_FragColor=vec4(color,1.);
 }`
}));
skyDome.renderOrder=-10;sky.add(skyDome);
const mountains=group(sky);
for(let j=0;j<62;j++){
 const a=j*2.39996,d=42+23*dice(),h=8+dice()*19,r=5+9*dice(),x=d*Math.sin(a),z=d*Math.cos(a);
 const mountain=cyl(mountains,j%2?0x689dcd:0x78aed9,x,-10+h*.15,z,r,h,8,.08);mountain.rotation.z=.17*Math.sin(a);
 if(h>19)cyl(mountains,0xd5f6ff,x-.359*h*Math.sin(mountain.rotation.z),-10+h*.525,z,r*.31,h*.25,8,.25).rotation.z=mountain.rotation.z
}
const flightDust=group(flight);
function dustField(){
 const geo=new T.BufferGeometry(),coords=[];
 for(let j=0;j<410;j++){
  let x=(dice()-.5)*70,z=-20-dice()*26,y=(dice()-.5)*70;coords.push(x,y,z)
 }
 geo.setAttribute('position',new T.Float32BufferAttribute(coords,3));
 const motes=new T.Points(geo,new T.PointsMaterial({map:softSpot,color:0xfff4c2,size:.37,transparent:true,opacity:.8,depthWrite:false,blending:T.AdditiveBlending}));flightDust.add(motes)
}
dustField();

// Three.js instance batches keep the original transform hierarchy for posing and picking.
const batchMaterials=new Map(),balls=[[7,5],[11,8],[17,12],[26,18],[36,24]].map(([u,v])=>new T.SphereGeometry(1,u,v));
const isRound=m=>m.geometry===shapes.get('b')||m.geometry===shapes.get('smooth');
const quality=()=>g.prefs?.graphics||'auto';
let currentScale=1,lastMode='',frames=0,frameTime=0,lastResize=-10000,lastReport=0;
function resolution(ratio){
 if(renderer.getPixelRatio()===ratio){currentScale=ratio;return}
 currentScale=ratio;renderer.setPixelRatio(ratio);
}
function applyGraphics(force=false){
 const mode=quality();if(!force&&mode===lastMode)return;
 lastMode=mode;frames=frameTime=0;
 const density=Math.min(devicePixelRatio,Math.sqrt(3600000/(innerWidth*innerHeight)));
 resolution(mode==='detail'?Math.min(devicePixelRatio,2):mode==='speed'?Math.min(.9,density):Math.min(1.19,density));
}
function tune(dt,t){
 if(dt<=0||dt>.6||document.hidden||$('modal').open||$('portal').open)return;
 frameTime+=dt;frames++;
 if(frameTime<1.25)return;
 const fps=frames/frameTime;frameTime=frames=0;
 if(g.prefs?.showFps)$('fps').textContent=Math.round(fps)+' FPS';
 if(quality()!=='auto'||t-lastResize<4200||f)return;
 const max=Math.min(1.6,devicePixelRatio,Math.sqrt(3600000/(innerWidth*innerHeight)));
 let r=currentScale;
 if(fps<44)r=Math.max(Math.min(max,1.06),r-.22);
 if(fps>58)r=Math.min(max,r+.09);
 if(Math.abs(currentScale-r)>.06){resolution(r);lastResize=t}
}
function liteGeo(m,scale,far=false){
 if(!isRound(m))return m.geometry;
 if(far)return balls[scale>.65?1:0];
 return balls[scale<.08?0:scale<.18?1:scale<.35?2:scale<.7?3:4]
}
function combine(root,parts,far=false){
 root.updateWorldMatrix(true,true);
 const local=new T.Matrix4().copy(root.matrixWorld).invert(),matrix=new T.Matrix4(),buckets=new Map();
 for(let m of parts){
  if(!m.visible||!m.isMesh||m.isInstancedMesh||m.material.transparent||m.material.vertexColors||m.material.map||m.material.emissive?.getHex()||!m.material.isMeshStandardMaterial)continue;
  const geo=liteGeo(m,Math.max(m.scale.x,m.scale.y,m.scale.z),far);
  const key=geo.uuid+Number(m.castShadow)+Number(m.receiveShadow);
  if(!buckets.has(key))buckets.set(key,{geo,items:[]});
  buckets.get(key).items.push(m)
 }
 for(const {geo,items} of buckets.values()){
  if(items.length<3){for(let m of items)m.geometry=geo;continue}
  const groupMesh=new T.InstancedMesh(geo,finishMat('scenery'),items.length);
  groupMesh.castShadow=items[0].castShadow;groupMesh.receiveShadow=items[0].receiveShadow;
  items.forEach((m,j)=>{
   groupMesh.setColorAt(j,m.material.color);
   groupMesh.setMatrixAt(j,matrix.multiplyMatrices(local,m.matrixWorld));
   m.visible=false;m.matrixAutoUpdate=false
  });
  root.add(groupMesh)
 }
}
function finishMat(style){
 if(!batchMaterials.has(style)){
  const params=style==='scenery'?{roughness:.78}:style==='jewel'?{roughness:.23,metalness:.17}:style==='eye'?{roughness:.18}:{roughness:.63};
  if(style.startsWith('fur-'))batchMaterials.set(style,coatShader(new T.MeshLambertMaterial(),style.slice(4)));
  else batchMaterials.set(style,style==='scenery'||style==='fur'?new T.MeshLambertMaterial():new T.MeshStandardMaterial(params))
 }
 return batchMaterials.get(style)
}
function freezeHidden(root){
 const update=root.updateMatrixWorld;
 root.updateMatrixWorld=function(force){if(this.visible)update.call(this,force)}
}
function optimizeScene(){
 for(let node of [home,sky,flight,padStage,player,...levels,...decorations])freezeHidden(node);
 for(const node of [house,home,yard,gym,shop,sky,balloon,farTrees,mountains]){
  const parts=node.children.filter(m=>m.isMesh&&!smoke.includes(m));
  combine(node,parts,node===sky||node===farTrees)
 }
 for(let node of sky.children.concat(farTrees.children)){
  if(node.isGroup&&node!==balloon&&node!==farTrees)combine(node,node.children,true)
 }
 for(const top of groves){
  combine(top.parent,top.parent.children);
  for(const m of top.children)if(m.isInstancedMesh){m.receiveShadow=false;if(m.count>350&&m.geometry.type==='IcosahedronGeometry')m.geometry=leafShape}
 }
 for(const l of levels)for(const isle of l.children)combine(isle,isle.children,true);
 for(const p of fluffs)combine(p,p.children,true);
 for(const node of [house,grass]){node.updateWorldMatrix(true,true);node.matrixWorldAutoUpdate=false;node.updateMatrixWorld=()=>{}}
}
let crowd=[],petPool=[];
function retireCrowd(){
 for(const {batch,close} of crowd){home.remove(batch);batch.dispose();if(close){home.remove(close);close.dispose()}}
 crowd=[];petPool=petModels.slice()
}
function fillCrowd(){
 const grouped=new Map();
 if(petModels.length){
  const footprints=new T.InstancedMesh(spotPlane,contact,petModels.length);
  footprints.frustumCulled=false;footprints.instanceMatrix.setUsage(T.DynamicDrawUsage);
  home.add(footprints);
  crowd.push({batch:footprints,shadows:true,parts:petModels.map(e=>{e.shadow.visible=false;return e.shadow})})
 }
 for(const entry of petModels){
  const root=entry.model;
  root.traverse(m=>{
   if(!m.isMesh||m.isInstancedMesh||m.material.transparent||m.material.map)return;
   if(m.userData.fine||!m.visible&&!m.userData.packed){if(m.userData.fine){m.visible=false;m.updateMatrixWorld=()=>{}}return}
   const size=Math.max(m.scale.x,m.scale.y,m.scale.z),style=m.material.userData.coat?'fur-'+m.material.userData.coat:m.material.color.getHex()===0x211d3a?'eye':m.material.metalness>.1?'jewel':'fur';
   const lod=size>=.3?2:size>=.128?1:0;
   const key=(isRound(m)?'ball'+lod:m.geometry.uuid)+style;
   if(!grouped.has(key))grouped.set(key,{geo:m.geometry,round:isRound(m),lod,style,parts:[]});
   m.petEntry=entry;grouped.get(key).parts.push(m);m.userData.packed=true;m.visible=false
  })
 }
 for(const b of grouped.values()){
  b.batch=makeBatch(b,false);
  if(b.round||simpleShape(b.geo)!==b.geo)b.close=makeBatch(b,true);
  crowd.push(b)
 }
 petPool=[];
}
// Keep whole pet colours in step with their transforms while compacting the visible list.
const viewVolume=new T.Frustum(),viewProjection=new T.Matrix4(),petBall=new T.Sphere();
function makeBatch(b,high){
 const {geo,style,parts}=b;
 const batch=new T.InstancedMesh(geo,finishMat(style),parts.length);
 batch.instanceMatrix.setUsage(T.DynamicDrawUsage);
 batch.setColorAt(0,parts[0].material.color);
 batch.instanceColor.setUsage(T.DynamicDrawUsage);
 batch.frustumCulled=false;
 batch.count=0;
 batch.name=high?'foreground pets':'yard pets';
 home.add(batch);return batch
}
function smallPetShape(geo){
 const key=geo.userData.shapeKey;
 if(!key||!Object.hasOwn(profiles,key))return geo;
 const [rows,sides,exponent]=profiles[key];
 const entries=rows.filter((_,i)=>i===0||i===rows.length-1||i%2===1);
 return loft(entries,key==='cheeks'?12:Math.min(8,sides),exponent)
}
function submitBatch(batch){
 batch.visible=batch.count>0;
 if(!batch.visible)return;
 for(let a of [batch.instanceMatrix,batch.instanceColor]){
  a.clearUpdateRanges();a.addUpdateRange(0,batch.count*a.itemSize);a.needsUpdate=true
 }
}
scene.onBeforeRender=()=>{
 if(!home.visible||!crowd.length)return;
 const grade=quality()==='detail',quick=quality()==='speed';
 viewVolume.setFromProjectionMatrix(viewProjection.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
 for(const e of petModels){
  petBall.center.setFromMatrixPosition(e.o.matrixWorld);
  const scale=e.model.scale.x;
  petBall.center.y+=scale;
  petBall.radius=1.69*scale;
  const depth=petBall.center.distanceToSquared(cam.position);
  e.renderTier=!viewVolume.intersectsSphere(petBall)?0:!quick&&depth<(grade?24:10.89)?2:1
 }
 for(const b of crowd){
  const {batch,close}=b;
  if(b.shadows){
   let n=0;
   for(let i=0;i<petModels.length;i++)if(petModels[i].renderTier)batch.setMatrixAt(n++,b.parts[i].matrixWorld);
   batch.visible=!!n;batch.count=n;batch.instanceMatrix.needsUpdate=true;continue
  }
  if(b.round){
   batch.geometry=grade?balls[b.lod]:lowBalls[b.lod];
   close.geometry=balls[b.lod+(grade?1:0)]
  }else batch.geometry=grade?b.geo:simpleShape(b.geo);
  batch.count=0;if(close)close.count=0;
  for(const part of b.parts){
   const rank=part.petEntry.renderTier;
   if(!rank)continue;
   const target=rank===2&&close?close:batch;
   target.setColorAt(target.count,part.material.color);target.setMatrixAt(target.count++,part.matrixWorld)
  }
  submitBatch(batch);if(close)submitBatch(close)
 }
};

const lowBalls=[new T.IcosahedronGeometry(1,0),new T.SphereGeometry(1,7,5),new T.SphereGeometry(1,10,7)];
lowBalls[0].setAttribute('normal',lowBalls[0].attributes.position.clone());
const affordable=new Map();
function simpleShape(geo){
 if(affordable.has(geo))return affordable.get(geo);
 const p=geo.parameters;let reduced=smallPetShape(geo);
 if(geo.type==='TorusGeometry')reduced=new T.TorusGeometry(p.radius,p.tube,5,24);
 if(geo.type==='CylinderGeometry'&&p.radialSegments>12)reduced=new T.CylinderGeometry(p.radiusTop,p.radiusBottom,1,12);
 affordable.set(geo,reduced);return reduced
}
function trimWorld(){
 const barkBatch=new T.InstancedMesh(shapes.get('d12_0.62'),trunkMat,groves.length*24);
 let n=0;
 for(const top of groves){
  const tree=top.parent,distant=tree.parent!==home;
  tree.updateWorldMatrix(true,true);
  for(const m of tree.children)if(m.material===trunkMat){
   if(distant&&m.scale.y>1.1)continue;
   if(!distant)barkBatch.setMatrixAt(n++,m.matrixWorld);
   m.visible=false
  }
  for(const m of top.children)if(m.isInstancedMesh){
   if(distant&&(m.count>175||m.geometry.type==='SphereGeometry'))m.visible=false;
   if(m.count>20||distant)m.geometry=leafShape;
   m.material=finishMat('scenery')
  }
 }
 barkBatch.count=n;barkBatch.castShadow=true;home.add(barkBatch);
 beds.geometry=leafShape;
 skyDome.renderOrder=20;
 for(const m of smoke)m.geometry=balls[1];
 for(const m of [mainHand,coin])combine(m,m.children);
 for(const m of [hands,weight,palm])freezeHidden(m);
 for(let g of [yard,house,sky,home,gym,shop,...groves.map(t=>t.parent)]){
  for(let child of g.children)if(child.isMesh&&!child.visible&&!child.children.length)child.updateMatrixWorld=()=>{}
 }
}
leafShape.setAttribute('normal',leafShape.attributes.position.clone());
// Skywatch Cottage, a hand-built timber observatory.
const cedarRed=0x874631,copper=0xc4763c,patina=0x247377,blueTile=0x266b7e,
      butter=0xffdf9a,walnut=0x542f35,duskWood=0x553547,alloy=0xffbe43,
      linen=0xfff1c5,brassLite=0xffda77,seaGlass=0x71dece;
function ornamentMesh(p,finish='stone',scale=.72,casts=false){
 const m=bakeParts(p,finish,scale);
 if(m){m.castShadow=casts;m.receiveShadow=casts}
 return m
}
function beam(p,c,from,to,w,d=w){
 const l=new V(...from),end=new V(...to),v=end.clone().sub(l);
 const m=box(p,c,...l.lerp(end,.5).toArray(),w,v.length(),d);
 m.quaternion.setFromUnitVectors(new V(0,1,0),v.normalize());return m
}
function disc(p,c,x,y,z,r,h,facets=24){
 const m=cyl(p,c,x,y,z,r,h,facets);m.rotation.x=Math.PI*.5;return m
}
function rimFront(p,c,x,y,z,r,t,N=32){
 return shape3(p,'round'+N+'-'+t/r,()=>new T.TorusGeometry(1,t/r,6,N),c,x,y,z,r)
}
function arch(p,c,x,y,z,r,wall,arc=Math.PI){
 return shape3(p,'arch'+arc+'-'+wall/r,()=>new T.TorusGeometry(1,wall/r,7,32,arc),c,x,y,z,r)
}
function roundedPanel(p,c,x,y,z,w,h,d,r=.12){
 const m=shape3(p,'panel'+r,()=>{
  const s=new T.Shape();s.moveTo(-.5+r,-.5);s.lineTo(.5-r,-.5);s.quadraticCurveTo(.5,-.5,.5,-.5+r);s.lineTo(.5,.5-r);
  s.quadraticCurveTo(.5,.5,.5-r,.5);s.lineTo(-.5+r,.5);s.quadraticCurveTo(-.5,.5,-.5,.5-r);s.lineTo(-.5,-.5+r);s.quadraticCurveTo(-.5,-.5,-.5+r,-.5);
  return new T.ExtrudeGeometry(s,{depth:.9,bevelThickness:.05,bevelSize:.014,bevelSegments:2,curveSegments:3})
 },c,x,y,z-d*.45,w,h,d);
 return m
}
function porthole(p,x,y,z,r,glass=0x296681){
 let o=group(p,x,y,z);o.scale.setScalar(r);
 disc(o,walnut,0,0,0,1.18,.263);
 disc(o,glass,0,0,.132,.95,.074);
 rimFront(o,butter,0,0,.22,.955,.094);
 rimFront(o,copper,0,0,.14,1.112,.058);
 for(let i=0;i<8;i++){
  const a=i*.7854;
  ball(o,alloy,Math.sin(a)*1.104,Math.cos(a)*1.104,.215,.046)
 }
 for(let j of [-1,1]){
  const shine=box(o,0x9be3dc,-.4*j,.145,.192,.124,1.19,.025);shine.rotation.z=-.459;
 }
 box(o,butter,0,0,.24,.115,1.91,.117);box(o,butter,0,0,.237,1.91,.117,.115);
 return o
}
function cottage(){
 const shell=group(house),metal=group(house),lit=group(house);
 const scope=group(shell,-.33,4.572,-.044);
 cyl(scope,walnut,0,0,0,1.204,.324,32);
 cyl(scope,creamWood,0,.191,0,1.117,.37,32);
 cyl(scope,copper,0,.201,0,1.13,.147,32);
 for(let j=0;j<24;j++){
  const a=j*Math.PI/12;
  let lock=box(scope,j%3?alloy:brassLite,Math.sin(a)*1.127,.194,Math.cos(a)*1.127,.062,.135,.039);lock.rotation.y=a
 }
 // Fluted oxidised copper dome, observatory railing and gold ribs.
 const shellProfile=[[0,0],[.001,1.044],[.129,1.052],[.364,1.004],[.574,.882],[.79,.655],[.938,.355],[1.008,.032]];
 shape3(scope,'copperDome',()=>loft(shellProfile,32),patina,0,.324,0);
 ring(scope,0x124957,0,.37,0,1.047,.063);
 ring(scope,brassLite,0,.445,0,1.052,.028);
 for(let j=0;j<12;j++){
  const seg=group(scope);seg.rotation.y=Math.PI*j/6;
  shape3(seg,'cupolaRib',()=>stroke3([[0,.437,1.052],[0,.682,1.006],[0,.907,.882],[0,1.107,.656],[0,1.268,.358],[0,1.34,.02]],.023,5,12),0x60b7ac,0,0,0);
  if(j%3===0)porthole(seg,0,.716,.965,.182,0xffbd59)
 }
 cyl(scope,alloy,0,1.34,0,.194,.072,20);
 form(scope,'drop',brassLite,0,1.463,0,.126,.187,.126);
 const telescope=group(scope,-.437,.88,.441);telescope.rotation.order='YXZ';
 telescope.rotation.y=-1.202;telescope.rotation.x=-.313;
 for(const [z,r,length,color] of [[.203,.244,.65,duskWood],[.457,.298,.17,alloy],[.821,.214,.741,blueTile],[1.171,.254,.099,copper],[1.465,.271,.56,patina],[1.788,.349,.193,alloy],[1.892,.273,.051,0x17324e],[1.922,.224,.03,0x429cc1]]){
  disc(telescope,color,0,0,z,r,length)
 }
 for(let j=0;j<3;j++)rimFront(telescope,brassLite,0,0,.712+.115*j,.216,.012,24);
 ball(telescope,0xc5fffb,-.073,.074,1.951,.051,.036,.022);
 for(let t of [-1,1]){
  const dormer=group(shell,t*2.593,3.81,1.352);
  cyl(dormer,walnut,0,.044,.021,.626,1.272,18).rotation.x=Math.PI/2;
  disc(dormer,0xfbd17d,0,.038,.642,.547,.071);
  porthole(dormer,0,.033,.717,.387);
  const hood=arch(dormer,blueTile,0,.08,.658,.614,.133);
  for(let j=0;j<6;j++)arch(dormer,j%2?0x328e8c:0x247476,0,.08,.529-j*.173,.62,.118);
  arch(dormer,creamWood,0,.073,.761,.632,.05);
  arch(dormer,alloy,0,.076,.787,.536,.026);
  roundedPanel(dormer,cedarRed,0,-.444,.673,1.31,.142,.298);
  box(dormer,brassLite,0,-.399,.818,1.211,.036,.051);
  medallion(dormer,0,.69,.833,.134,4,gold);
  for(let s of [-1,1])ball(dormer,alloy,s*.626,.036,.8,.08);
  // Carved bargeboards and a row of scallops below the eaves.
  beam(shell,cedarRed,[4.349*t,2.916,2.572],[4.349*t,4.827,-.051],.174,.252);
  beam(shell,creamWood,[4.395*t,3.016,2.622],[4.395*t,4.907,-.014],.104,.145);
  beam(shell,walnut,[3.767*t,2.12,1.78],[4.227*t,2.945,2.303],.178,.163);
  for(let j=0;j<9;j++){
   const x=t*(.249+j*.477);
   disc(shell,walnut,x,2.881,2.541,.234,.143,14);
   disc(shell,j%2?0xb55839:0x994a36,x,2.895,2.609,.216,.055,14);
   ball(metal,alloy,x,2.819,2.65,.034)
  }
  for(let j=0;j<3;j++){
   const x=t*(4.073-.058*j);
   box(shell,j===1?copper:walnut,x,2.731-j*.146,2.309-j*.117,.26,.151,.522)
  }
 }
 box(shell,walnut,0,2.99,2.601,8.94,.172,.172);
 box(shell,0xe39252,0,3.002,2.695,8.946,.039,.032);
 // Door, transom arch and an envelope slot.
 disc(shell,walnut,0,1.934,1.784,.95,.19,32);
 disc(shell,0x1c6d68,0,1.941,1.903,.789,.089);
 arch(shell,creamWood,0,1.942,1.992,.872,.078);
 arch(shell,alloy,0,1.947,1.998,.741,.027);
 for(let t of [-1,1]){
  box(shell,creamWood,.869*t,1.024,1.978,.126,1.91,.123);
  box(shell,0x8c4839,.863*t,.307,1.99,.201,.317,.277);
  for(let j of [0,1]){
   roundedPanel(shell,walnut,t*.687,.52+j*1.036,1.977,.321,.092,.061);
   ball(metal,brassLite,t*.562,.521+j*1.036,2.025,.028)
  }
 }
 porthole(shell,0,2.123,2.033,.298,0x1e5062);
 roundedPanel(metal,alloy,0,1.263,2.008,.512,.147,.046);
 roundedPanel(metal,walnut,0,1.263,2.042,.427,.06,.016);
 roundedPanel(metal,brassLite,0,1.302,2.064,.451,.029,.017);
 cabochon(metal,.491,1.017,2.033,.104,0x125557,true);
 for(let t of [-1,1]){
  // Louvered shutters flank the glazed windows.
  for(let u of [-1,1]){
   let pane=group(shell,t*2.47+u*.884,1.662,1.837);
   pane.rotation.y=.22*u;
   roundedPanel(pane,0x16595b,0,0,0,.314,1.411,.104);
   for(let j=-4;j<=4;j++)box(pane,j%2?0x43958b:0x33877e,0,j*.141,.072,.261,.115,.053).rotation.x=-.31;
   for(let j of [-1,1])box(pane,butter,0,j*.637,.118,.317,.044,.035);
   medallion(pane,0,.042,.145,.089,4,brassLite)
  }
 }
 ornamentMesh(shell,'stone',.53,true);
 ornamentMesh(metal,'brass',.73);
}
cottage();

const terrace=group(yard);
let stepsBuilt=0;
function terraceHeight(row,rows){return row*([0,0,.255,.231,.204,.181][rows])}
function raiseGarden(rows){
 if(stepsBuilt===rows)return;
 stepsBuilt=rows;
 terrace.clear();
 for(let j=1;j<rows;j++){
  const z=((rows-1)/2-j)*3.23/rows,height=terraceHeight(j,rows),depth=3.23/rows;
  const plank=box(terrace,0x814b32,0,height*.5+.034,z,10.38,height,depth+.004);
  plank.material=cedar;
  let lawnPiece=box(terrace,j%2?0x72be5a:0x8fc964,0,height+.011,z,10.4,.064,depth+.014);
  lawnPiece.receiveShadow=true;
  box(terrace,0x467e52,0,height-.026,z+depth*.5,10.4,.046,.048)
 }
}
function borderBloom(p,x,y,z,r,tone,turn){
 const bud=group(p,x,y,z);
 bud.scale.setScalar(r);bud.rotation.set(-.581,turn,.14);
 for(let j=0;j<5;j++){
  const u=j*1.256637;
  form(bud,'petal',tone,.363*Math.sin(u),.363*Math.cos(u),0,.315,.513,.182,-u)
 }
 ball(bud,0xffbd21,0,0,.188,.312,.309,.247);
 ball(bud,0xffed8c,-.097,.067,.413,.094)
}
function borderPlant(p,x,y,z,scale,color){
 let plant=group(p,x,y,z);plant.scale.setScalar(scale);
 for(let j=0;j<6;j++){
  let t=j*1.047;
  let stalk=group(plant);stalk.rotation.y=t+.22;
  const h=.137+(j%3)*.034;
  form(stalk,'leaf',[0x218367,0x6ca835,0x3b9e53][j%3],0,h*.652,h*.738,.104,h,.057).rotation.x=.676+.189*(j%2)
 }
 if(color)borderBloom(plant,0,.307,0,.179,color,Math.sin(x)*.51)
}
function gardenGate(){
 const frame=group(yard);
 const botany=group(yard);
 // Centre gate with a step-through sightline and brass latch.
 for(let d of [-1,1]){
  let post=group(frame,1.065*d,0,1.8);
  for(let [w,h,y,col] of [[.211,.078,.071,walnut],[.179,.434,.254,butter],[.219,.052,.453,cedarRed],[.246,.054,.489,brassLite]]){
   box(post,col,0,y,0,w,h,w)
  }
  form(post,'drop',patina,0,.568,0,.084,.113,.084);
  ball(post,alloy,0,.688,0,.03);
  for(let j=0;j<4;j++){
   const x=(j+.5)*.229*d;
   let top=.293+.079*(1-Math.cos(j*.97));
   roundedPanel(frame,j%2?0x398d79:0x287870,x,top/2+.024,1.832,.211,top,.053,.18);
   ball(frame,brassLite,x,.229,1.866,.021)
  }
  beam(frame,butter,[d*.033,.09,1.878],[d*.913,.296,1.878],.056,.038);
  for(let j=0;j<3;j++){
   const x=(j+2.5)*1.065*d;
   if(j!==1)box(frame,0x8c4b38,x,.273,1.806,.683,.064,.104).rotation.z=d*.44;
   for(let i=0;i<4;i++){
    let color=[0xffa07c,0xffde7c,0xfff2da,0xf85f97][(j+i)%4];
    borderPlant(botany,x+d*(i-1.5)*.237,.021,1.962+.099*Math.sin(i),.51+dice()*.399,i===2||i===0?color:null)
   }
  }
  for(let j=0;j<4;j++){
   const x=d*(j+2)*1.065;
   box(frame,copper,x,.122,1.79,.176,.098,.169);
   box(frame,patina,x,.396,1.79,.168,.081,.171);
   ball(frame,gold,x,.403,1.884,.034)
  }
  for(let i=0;i<2;i++){
   const pillar=group(frame,d*5.325,0,i?1.79:-1.79);
   box(pillar,walnut,0,.423,0,.231,.759,.246);
   box(pillar,butter,0,.089,0,.306,.148,.31);
   box(pillar,alloy,0,.757,0,.283,.083,.28);
   cyl(pillar,0xffe187,0,.921,0,.133,.299,6,1.16);
   for(let t=0;t<6;t++)box(pillar,walnut,.139*Math.sin(Math.PI*t/3),.926,.139*Math.cos(Math.PI*t/3),.024,.298,.024);
   cyl(pillar,patina,0,1.129,0,.208,.124,6,.387);
   ball(pillar,alloy,0,1.222,0,.058)
  }
  for(let j=0;j<4;j++){
   const x=d*(1.72+j*.561);
   borderPlant(botany,x,.022,-1.773,.763,j%2?0xff784f:0xffce4d)
  }
 }
 cabochon(frame,0,.299,1.928,.152,0x1e6f70,true);
 ornamentMesh(frame,'paint',.71,true);ornamentMesh(botany,'stone',.55)
}
gardenGate();
// Dappled contact colour under the fence, stepping stones, trees and landing disk.
function gardenShading(){
 const g=lawn.image.getContext('2d'),s=lawn.image.width,unit=s/17.14;
 function spot(x,z,rx,rz,opacity,color='#0e4552'){
  g.save();g.translate(s*.5+z*unit,s*.5-x*unit);g.scale(rz*unit,rx*unit);g.globalAlpha=opacity;
  let tint=g.createRadialGradient(0,0,0,0,0,1);
  tint.addColorStop(0,color);tint.addColorStop(.62,color+'93');tint.addColorStop(1,color+'00');
  g.fillStyle=tint;g.fillRect(-1,-1,2,2);g.restore()
 }
 for(let t of [-1,1]){
  spot(4.27*t,2.51,2.196,2.197,.764);
  spot(5.92*t,-2.688,2.249,3.772,.67);
  spot(6.88*t,3.61,2.129,1.983,.57);
  for(let i=0;i<6;i++)spot(t*i*1.065,.293,.744,.384,.55);
  for(let j=0;j<4;j++)spot(t*(1.18+j*.65),1.81-j*.105,.454,.352,.509);
  for(let j=0;j<51;j++){
   const x=(dice()*2.914+4.702)*t,z=dice()*8.74-3.731;
   spot(x,z,.189+dice()*.608,.144+dice()*.583,.089+dice()*.133,j%2?'#0d5965':'#1d6c54')
  }
 }
 spot(0,3.54,2.449,2.449,.841);lawn.needsUpdate=true
}
gardenShading();

function token(p){
 p.clear();
 let goldwork=group(p);
 disc(goldwork,0xd47719,0,0,0,.56,.147,48);
 for(let j=0;j<40;j++){
  const theta=j*Math.PI/20;
  box(goldwork,0xf4a122,.554*Math.sin(theta),.554*Math.cos(theta),0,.048,.031,.138).rotation.z=-theta
 }
 for(let side of [-1,1]){
  const medal=group(goldwork);
  if(side===-1)medal.rotation.y=Math.PI;
  disc(medal,0xffc027,0,0,.085,.548,.024,48);
  rimFront(medal,0xffdb69,0,0,.093,.505,.043,48);
  rimFront(medal,0xae5417,0,0,.101,.436,.012,48);
  for(let j=0;j<20;j++){
   const a=j*Math.PI/10;
   ball(medal,0xffec9e,Math.sin(a)*.397,Math.cos(a)*.397,.108,.015)
  }
  medallion(medal,0,-.018,.111,.354,5,0xb45916,.566);
  medallion(medal,0,.005,.145,.327,5,0xffde6b,.55);
  medallion(medal,0,.015,.194,.204,5,0xffae25,.52);
  ball(medal,0xfffbbd,-.08,.066,.229,.039,.02,.015).rotation.z=.572
 }
 ornamentMesh(goldwork,'brass',.56)
}
token(coin);
function exercisePlatform(p,isGym){
 const base=group(p),glow=group(p);
 const accent=isGym?0x5cecbc:0xffd672,shadow=isGym?0x12606b:0x913c25;
 cyl(base,shadow,0,.289,0,1.389,.016,56);
 cyl(base,isGym?0x168c83:0xe3892c,0,.301,0,1.314,.012,56);
 for(let r of [.792,1.187,1.363])ring(base,accent,0,.312,0,r,.012);
 for(let r of [1.643,1.716])ring(base,shadow,0,r===1.643?.229:.113,0,r,.037);
 for(let j=0;j<24;j++){
  let theta=j*Math.PI/12;
  const part=group(base);part.rotation.y=theta;
  box(part,j%2?butter:accent,0,.313,1.082,.056,.018,j%2?.113:.182);
  box(part,0x223956,0,.165,1.699,.248,.206,.097);
  box(part,j%3?copper:brassLite,0,.195,1.751,.236,.027,.019);
  box(glow,accent,1.754*Math.sin(theta),.129,1.754*Math.cos(theta),.132,.045,.012).rotation.y=theta;
  if(j%3===0){
   roundedPanel(part,walnut,0,.168,1.77,.144,.192,.041);
   medallion(part,0,.173,1.797,.064,4,alloy)
  }
 }
 if(isGym){
  const bolt=new T.Shape();
  bolt.moveTo(.159,.707);bolt.lineTo(-.468,-.052);bolt.lineTo(-.071,-.052);bolt.lineTo(-.173,-.694);bolt.lineTo(.463,.085);bolt.lineTo(.044,.085);bolt.closePath();
  shape3(glow,'groundBolt',()=>new T.ExtrudeGeometry(bolt,{depth:.009,bevelEnabled:false}),0xfff1a0,0,.318,0).rotation.x=-Math.PI/2
 }else{
  for(let j=0;j<4;j++){
   ring(base,brassLite,0,.396+.15*j,0,.535,.011);
   for(let i=0;i<18;i++){
    const a=i*Math.PI/9+j*.14;
    box(base,0xffbb3b,.529*Math.sin(a),.396+.15*j,.529*Math.cos(a),.035,.094,.045).rotation.y=a
   }
  }
  medallion(base,0,.94,0,.332,5,0xff9c1b).rotation.x=-Math.PI/2
 }
 ornamentMesh(base,'paint',.43);ornamentMesh(glow,'luminous')
}
exercisePlatform(gym,true);exercisePlatform(shop,false);
function gripDetails(parent,n,accent,caseColor,edge,radius){
 const p=group(parent);
 for(let t of [-1,1]){
  const end=group(p,t*1.124,0,0);end.rotation.y=t*Math.PI/2;
  disc(end,0x292543,0,0,.016,.128,.052,16);
  rimFront(end,edge,0,0,.053,.106,.014,16);
  medallion(end,0,0,.056,.071,3+n%6,accent,.48);
  const plate=group(p,t*1.009,0,0);plate.rotation.y=t*Math.PI/2;
  for(let i=0;i<8;i++){
   let a=i*Math.PI*.25;
   disc(plate,caseColor,radius*.83*Math.sin(a),radius*.83*Math.cos(a),.006,.023,.025,8);
   disc(plate,edge,radius*.83*Math.sin(a),radius*.83*Math.cos(a),.024,.014,.011,6)
  }
  for(let j=0;j<3;j++){
   let ridge=ring(p,j%2?accent:edge,t*(.421+j*.039),0,0,.107,.011);ridge.rotation.y=Math.PI*.5
  }
 }
 const b=ornamentMesh(p,'paint',1.19);
 // Keep only the merged mesh as a direct child so the hand and ground prop can share it.
 if(b){parent.add(b);p.removeFromParent()}
}

optimizeScene();trimWorld();
const windmills=[];
function windmill(x,y,z,size,rotation){
 const land=group(sky,x,y,z);land.rotation.y=rotation;land.scale.setScalar(size);
 const hill=group(land),sails=group(land,0,2.847,1.023);
 cyl(hill,0x5d4c66,0,-1.175,0,.447,2.157,10,5.45);
 cyl(hill,0xd39167,0,-.401,0,2.194,.521,10,1.16);
 cyl(hill,0x83c86b,0,-.109,0,2.575,.342,14,1.04);
 cyl(hill,0xffdfb1,0,1.448,0,1.046,2.843,16,.68);
 cyl(hill,walnut,0,.2,0,1.05,.221,16,.981);
 cyl(hill,cedarRed,0,2.73,0,.783,.204,16);
 shape3(hill,'millRoof',()=>loft([[0,0],[.01,1.042],[.22,.925],[.745,.422],[1,.17],[1.233,.011]],16),0xe55736,0,2.846,0);
 ball(hill,brassLite,0,4.116,0,.134);
 for(let a=0;a<8;a++){
  const frame=group(hill);frame.rotation.y=a*.7854;
  roundedPanel(frame,0x31516c,0,1.726,.84,.327,.574,.116,.26);
  box(frame,butter,0,1.766,.933,.042,.476,.05);
  box(frame,butter,0,1.796,.935,.34,.062,.054);
  box(frame,cedarRed,0,1.419,.94,.41,.061,.167)
 }
 for(let u of [-1,1]){
  for(let j=0;j<3;j++){
   const tree=group(hill,(1.36+j*.4)*u,0,j%2*.74-.431);
   const s=1.159-j*.18;tree.scale.setScalar(s);
   cyl(tree,cedarRed,0,.315,0,.087,.724,8);
   for(let k=0;k<3;k++)cyl(tree,[0x194f4c,0x2d9673,0x7dbc56][k],0,.724+k*.44,0,.481-.08*k,.898,9,.032)
  }
 }
 for(let j=0;j<4;j++){
  const wing=group(sails);wing.rotation.z=j*Math.PI/2;
  box(wing,walnut,0,1.23,0,.113,2.563,.107);
  for(let k=0;k<5;k++)box(wing,k===4?0xea623b:0xfff6ce,.291,.827+k*.368,0,.462,.354,.054).rotation.x=.21;
  box(wing,0xa04829,.533,1.584,0,.063,1.884,.067)
 }
 disc(sails,walnut,0,0,.036,.293,.29);
 disc(sails,alloy,0,0,.225,.186,.126);
 ornamentMesh(hill,'stone',.29);ornamentMesh(sails,'stone',.3);windmills.push(sails)
}
windmill(16.56,8.292,-20.63,1.077,-.51);
windmill(-13.61,3.613,19.92,1.44,2.28);
windmill(24.56,1.889,6.73,1.655,-1.923);
function skyShip(){
 balloon.clear();
 const p=group(balloon);
 // Alternating fabric gores, with a narrower throat than a sphere.
 const levels=[[-.637,.213],[-.409,.38],[-.199,.579],[.182,.863],[.586,1.001],[.984,1.015],[1.324,.915],[1.656,.643],[1.818,.342],[1.861,.01]];
 for(let j=0;j<12;j++){
  let lobe=group(p);lobe.rotation.y=j*Math.PI/6;
  const mesh=shape3(lobe,'balloonCloth',()=>{
   const mesh=new T.LatheGeometry(levels.map(([y,r])=>new T.Vector2(r,y)),4,0,Math.PI/6);
   const v=mesh.attributes.position;
   for(let k=0;k<v.count;k++){
    let ratio=1+.041*Math.sin(Math.floor(k/levels.length)*Math.PI/4);v.setXYZ(k,v.getX(k)*ratio,v.getY(k),v.getZ(k)*ratio)
   }
   mesh.computeVertexNormals();return mesh
  },[0xf25438,0xffeab8,0xec7045,0xffd476][j%4],0,0,0);
  if(j%2===0){
   const a=j*Math.PI/6;
   beam(p,0x7e432f,[.376*Math.sin(a),-.404,.376*Math.cos(a)],[.238*Math.sin(a),-1.166,.238*Math.cos(a)],.021)
  }
 }
 for(let [radius,height] of [[.238,-.609],[.472,-.319],[1.03,.568],[.35,1.823]])ring(p,alloy,0,height,0,radius,.031);
 cyl(p,cedarRed,0,-.66,0,.217,.132,12);
 cyl(p,0x975839,0,-1.242,0,.232,.378,12,1.267);
 cyl(p,brassLite,0,-1.069,0,.318,.092,12);
 cyl(p,duskWood,0,-1.389,0,.256,.071,12);
 for(let i=0;i<6;i++){
  const seal=group(p);seal.rotation.y=i*Math.PI/3+.221;
  medallion(seal,0,.84,1.059,.139,5,alloy);
 }
 ornamentMesh(p,'paint',.25);
 balloon.position.z=-13.82;balloon.scale.setScalar(1.221)
}
skyShip();
const driftMaterial=new T.MeshLambertMaterial({side:T.DoubleSide});
const driftCount=46;
const petals=new T.InstancedMesh(new T.OctahedronGeometry(1),driftMaterial,driftCount);
petals.frustumCulled=false;
const floatLeaf=new T.Object3D();
for(let j=0;j<driftCount;j++)petals.setColorAt(j,new T.Color([0xff96ba,0xffd7d9,0xfff1ae,0xff9e8c][j%4]));
home.add(petals);
function breezeGarden(t){
 for(let j=0;j<windmills.length;j++)windmills[j].rotation.z=.371+t*(.31+.07*j);
 petals.visible=quality()!=='speed';if(!petals.visible)return;
 for(let j=0;j<driftCount;j++){
  const u=((t*(.091+(j%5)*.007)+j*.61803)%1),v=j*2.3999;
  let z=-2+1.78*Math.sin(v)+3.234*u+.72*Math.cos(t+j),y=.159+3.937*(1-u),x=-6.607+5.584*u+1.25*Math.cos(v+t*.7);
  floatLeaf.position.set(x,y,z);
  floatLeaf.rotation.set(t*1.92+j,v+t*1.227,t*.786+v);
  floatLeaf.scale.set(.031,.009,.065).multiplyScalar(Math.sin(Math.PI*u));
  floatLeaf.updateMatrix();petals.setMatrixAt(j,floatLeaf.matrix)
 }
 petals.instanceMatrix.needsUpdate=true
}
function canopies(){
 const leaf=loft([[-1,.002,.002],[-.51,.69,.826],[0,.912,1],[.456,.797,.759],[1,0,0]],6);
 // The new boughs move with the original trees and their fruit.
 for(const top of groves){
  const trunk=top.parent;
  if(trunk.parent!==home)continue;
  const pieces=top.children.filter(m=>m.isInstancedMesh);
  const [branches,foliage,fruit]=pieces;
  const pine=foliage.count===275,pink=!pine&&trunk.position.x<0&&trunk.position.z<0;
  const leafColors=pink?[0xe7608f,0xf884a7,0xff9bbb,0xffbfcc,0xffe2db]:pine?[0x11574b,0x1d8058,0x3c9b5e,0x7ac050,0xafd567]:[0x267550,0x40a457,0x73b93f,0x94ca3f,0xc6e868];
  const tmp=new T.Matrix4(),pose=new T.Object3D();
  // Hide the old sharp central spire. The last rosette tapers into a softer crown.
  if(pine)for(const m of top.children)if(m.geometry.type==='CylinderGeometry'&&!m.isInstancedMesh&&m.position.y>2.31)m.visible=false;
  const count=foliage.count;
  for(let j=0;j<count;j++){
   foliage.getMatrixAt(j,tmp);tmp.decompose(pose.position,pose.quaternion,pose.scale);
   if(pine){
    pose.rotation.x=.764;pose.rotation.z+=Math.PI*.21;
    pose.scale.set(.144,.213,.144);
    pose.position.y+=.034
   }else{
    const az=j*2.4;
    pose.rotation.set(.21*Math.cos(az),az,-.67*Math.sin(az)+.269*Math.sin(j*.57));
    pose.scale.set(.17+dice()*.064,.18+dice()*.13,.183+dice()*.05)
   }
   pose.updateMatrix();foliage.setMatrixAt(j,pose.matrix);
   const grade=Math.max(0,Math.min(4,Math.floor((pose.position.y-.62)*1.437+dice()*1.911)));
   foliage.setColorAt(j,new T.Color(leafColors[grade]))
  }
  foliage.geometry=leaf;foliage.instanceMatrix.needsUpdate=true;foliage.instanceColor.needsUpdate=true;
  foliage.computeBoundingSphere();
  if(!pine){
   const flowers=group(top);
   for(let j=0;j<fruit.count;j++){
    fruit.getMatrixAt(j,tmp);tmp.decompose(pose.position,pose.quaternion,pose.scale);
    let {x,y,z}=pose.position;
    if(z<.063||j%2===1)continue;
    if(pink){
     borderBloom(flowers,x,y+.135,z+.317,.145+[0,.04,.029][j%3],j%3?0xffe9e6:0xffb7c9,.54*x)
    }else{
     form(flowers,'bread',0xf85435,x,y+.052,z+.284,.149,.159,.154);
     form(flowers,'leaf',0x347236,x+.072,y+.223,z+.304,.052,.113,.029,-1.1);
     ball(flowers,0xffbb68,x-.04,y+.102,z+.412,.027)
    }
   }
   ornamentMesh(flowers,'stone',.54);
   if(pink)fruit.visible=false
  }else{
   const crown=group(top);
   for(let j=0;j<5;j++){
    const n=group(crown);n.rotation.y=j*1.25663;
    form(n,'leaf',leafColors[3+j%2],0,2.687,.126,.148,.427,.146).rotation.x=-.33
   }
   ornamentMesh(crown,'stone',.54)
  }
 }
}
canopies();

applyGraphics();addEventListener('resize',()=>applyGraphics(true));
let lastSample=0,warmIndex=0,lastStill=-1000;
function prepaint(){
 if(!document.hidden&&!f&&warmIndex<=level()){
  let i=warmIndex++;
  if(!eggPaint[i]){let before=seed;eggPaint[i]=paintEgg(i);seed=before;renderer.initTexture(eggPaint[i].map)}
  setOrnament(i);for(let side of [-1,1])eggWing(i,side);
 }
 setTimeout(()=>window.requestIdleCallback?requestIdleCallback(prepaint,{timeout:700}):prepaint(),warmIndex<=level()?180:2300)
}
setTimeout(prepaint,620);
// A read-only model room. Selection is local and never updates the player's collection or destination.
const exhibit=$('gallery');
let roomWorld=0,roomSpecies=29,roomMagic=0,roomEgg=false,roomYaw=.215,roomPitch=.113,roomZoom=1,roomSpin=false,roomDrag=null,roomFrame=0;
const galleryLights=group(showcase);
const rimKey=new T.DirectionalLight(0xffebc8,1.491);
rimKey.position.set(-2.9,4.1,4.4);
const bounceLight=new T.DirectionalLight(0x8dc9ff,.675);
bounceLight.position.set(2,1.74,1.2);galleryLights.add(rimKey,bounceLight);
showcase.children.filter(m=>m.isHemisphereLight).forEach(l=>l.intensity=1.47);
showcase.children.filter(m=>m.isDirectionalLight).forEach(l=>l.intensity*=.63);
function presentationBase(){
 stand.clear();
 const base=group(stand);stand.scale.set(.923,.75,.923);
 for(let [y,r,h,c] of [[-.176,1.088,.11,0x102d44],[-.11,1.167,.059,0x92502b],[-.063,1.156,.078,0x195264],[-.021,1.105,.047,0x267d7e],[.004,1.031,.017,0x328b80]]){
  cyl(base,c,0,y,0,r,h,72)
 }
 for(let [r,y,d] of [[1.173,-.108,.017],[1.163,-.033,.014],[1.092,.001,.013],[.89,.015,.008]]){
  ring(base,0xffc454,0,y,0,r,d)
 }
 for(let j=0;j<36;j++){
  let theta=j*Math.PI/18,pin=group(base);pin.rotation.y=theta;
  box(pin,0xffdc8d,0,.019,.976,.014,.011,j%3?.042:.118);
  if(j%3===0)medallion(pin,0,-.084,1.171,.056,4,0xffde8a)
 }
 ornamentMesh(base,'paint',.56);
 grounded(stand,0,.025,0,.877,.724);
 const soft=grounded(stand,0,-.268,0,1.78,1.37);soft.material=contact.clone();soft.material.opacity=.26
}
presentationBase();
function sharedPreview(){
 if(!previewer){previewer=new T.WebGLRenderer({alpha:true,antialias:true});previewer.setSize(800,800,false)}
 return previewer
}
function placeInRoom(){
 const holder=$('gCanvas'),w=holder.clientWidth,h=holder.clientHeight;
 if(!w||!h)return;
 const dpr=Math.min(2,devicePixelRatio,Math.sqrt(1850000/(w*h)));
 previewer.setSize(Math.round(w*dpr),Math.round(h*dpr),false);
 lens.aspect=w/h;lens.updateProjectionMatrix()
}
const roomSizeObserver=new ResizeObserver(()=>{if(exhibit.open)placeInRoom()});
roomSizeObserver.observe($('gCanvas'));
function restoreCamera(){
 roomYaw=.233;roomPitch=.159;roomZoom=1;roomDrag=null;roomSpin=false;
 $('gSpin').setAttribute('aria-pressed','false')
}
function showMuseum(asEgg=false,i=0,s=29){
 if(exhibit.open||busy||f)return;
 roomWorld=i;roomSpecies=s;roomMagic=0;roomEgg=asEgg;
 restoreCamera();
 const host=$('gCanvas'),renderer=sharedPreview();
 host.append(renderer.domElement);renderer.domElement.style.cssText='position:static;width:100%;height:100%;display:block;pointer-events:none';
 exhibit.showModal();placeInRoom();chooseModel(true)
}
function resetPreview(){
 display.clear();display.rotation.set(0,0,0);display.position.set(0,0,0);
 lens.aspect=1;lens.position.set(0,1.52,4.59);lens.lookAt(0,.91,0);lens.updateProjectionMatrix();
 previewer.setSize(800,800,false);
 roomDrag=null;roomSpin=false;roomFrame=0;
 if(location.hash==='#gallery')history.replaceState(null,'',location.pathname+location.search)
}
function showcaseTick(t){
 const dt=Math.min(.07,(t-roomFrame)*.001);roomFrame=t;
 if(roomSpin&&!roomDrag)roomYaw+=dt*.625;
 const age=(t-opened)*.001,model=display.children[0];
 display.rotation.y=roomYaw;
 if(model)model.userData.pose(age+.6);
 const radius=5.27*Math.max(1,.907/lens.aspect)/roomZoom;
 const target=.842;
 lens.position.set(0,target+Math.sin(roomPitch)*radius,Math.cos(roomPitch)*radius);
 lens.lookAt(0,target,0);previewer.render(showcase,lens)
}
function chooseModel(rebuild=false){
 const item=kinds[roomWorld*30+roomSpecies+roomMagic*species.length],i=roomWorld;
 const face=$('miniStage');
 face.style.setProperty('--glaze',new T.Color(schemes[i][0]).lerp(new T.Color(0xfff9eb),.58).getStyle());
 face.style.setProperty('--haze',new T.Color(schemes[i][1]).lerp(new T.Color(0xd4e4dd),.417).getStyle());
 $('gWorld').value=i;$('gEnchant').value=roomMagic;
 $('gShowEgg').setAttribute('aria-pressed',String(roomEgg));$('gShowPet').setAttribute('aria-pressed',String(!roomEgg));
 $('gPetTools').hidden=roomEgg;
 $('gCount').textContent=roomEgg?'星蛋　'+(i+1)+' / 50':world[i]+'　'+(roomSpecies+1)+' / 30';
 $('modelRank').textContent=roomEgg?['羽翼','叶翼','晶翼','机械翼','鳍翼'][wingStyles[i]]+'　✧　'+world[i]:ranks[item.r]+'　Lv.'+(item.r+1)+'　·　'+charms[roomMagic].name;
 $('modelName').textContent=roomEgg?eggNames[i]+'蛋':item.name;
 $('modelInfo').textContent=roomEgg?'本世界可孵化 30 种宠物':'院子收益　+'+compact(item.pay)+' 金币 / 秒';
 display.clear();opened=performance.now();
 if(roomEgg){
  const o=cloneEgg(i);display.add(o);
  const b=new T.Box3().setFromObject(o);
  o.scale.setScalar(Math.min(.647,2.095/(b.max.y-b.min.y)));o.userData.pose=t=>displayEgg(o,t)
 }else pet(display,item.id);
 const idx=roomEgg?i:roomSpecies;
 if(rebuild){
  const labels=roomEgg?eggNames:species.slice(i*30,i*30+30);
  const list=$('gList');list.replaceChildren();
  labels.forEach((name,id)=>{
   let b=document.createElement('button'),mark=document.createElement('i');
   mark.textContent=String(id+1).padStart(2,'0');b.append(mark,name);
   b.onclick=()=>{if(roomEgg)roomWorld=id;else roomSpecies=id;chooseModel()};list.append(b)
  })
 }
 const list=$('gList');
 for(let [j,button] of Array.from(list.children).entries())button.setAttribute('aria-pressed',String(idx===j));
 const node=list.children[idx],top=node.offsetTop-list.children[0].offsetTop;
 if(top<list.scrollTop||top+node.offsetHeight>list.scrollTop+list.clientHeight)list.scrollTop=Math.max(0,top-41)
}
world.forEach((name,i)=>$('gWorld').add(new Option(String(i+1).padStart(2,'0')+' · '+name,i)));
charms.forEach((a,i)=>$('gEnchant').add(new Option(a.name+'　×'+(a.factor/100),i)));
$('gWorld').onchange=e=>{roomWorld=+e.target.value;chooseModel(true)};
$('gEnchant').onchange=e=>{roomMagic=+e.target.value;chooseModel()};
$('gShowEgg').onclick=()=>{roomEgg=true;chooseModel(true)};
$('gShowPet').onclick=()=>{roomEgg=false;chooseModel(true)};
function shiftModel(dir,changeWorld=false){
 if(roomEgg||changeWorld)roomWorld=(roomWorld+50+dir)%50;
 else roomSpecies=(roomSpecies+30+dir)%30;
 chooseModel(changeWorld)
}
$('gEast').onclick=()=>shiftModel(1,true);$('gWest').onclick=()=>shiftModel(-1,true);
$('gNext').onclick=()=>shiftModel(1);$('gPrev').onclick=()=>shiftModel(-1);
$('leaveGallery').onclick=()=>exhibit.close();
exhibit.addEventListener('close',resetPreview);
$('gHome').onclick=restoreCamera;
$('gSpin').onclick=()=>{roomSpin=!roomSpin;$('gSpin').setAttribute('aria-pressed',String(roomSpin))};
function scaleModel(factor){roomZoom=T.MathUtils.clamp(roomZoom*factor,.79,2.25)}
$('gMinus').onclick=()=>scaleModel(.848);$('gPlus').onclick=()=>scaleModel(1.18);
$('gCanvas').onwheel=e=>{e.preventDefault();scaleModel(Math.exp(-e.deltaY*.00166))};
$('gCanvas').onpointerdown=e=>{
 e.currentTarget.setPointerCapture(e.pointerId);
 roomDrag={x:e.clientX,y:e.clientY,id:e.pointerId};
 if(roomSpin)$('gSpin').click()
};
$('gCanvas').onpointermove=e=>{
 if(!roomDrag||roomDrag.id!==e.pointerId)return;
 roomYaw+=(e.clientX-roomDrag.x)*.011;
 roomPitch=T.MathUtils.clamp(roomPitch+(e.clientY-roomDrag.y)*.007,-.298,1.17);
 roomDrag.x=e.clientX;roomDrag.y=e.clientY
};
$('gCanvas').onlostpointercapture=()=>roomDrag=null;
exhibit.onkeydown=e=>{
 if(e.target.tagName==='SELECT')return;
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();shiftModel(e.key==='ArrowLeft'?-1:1)}
};

// Five lightweight landscape kits are reused by all 50 flight worlds.
function terrainKit(style){
 const p=new T.Group(),cold=style===2,sea=style===4,gear=style===3;
 const land=[0x7bb89d,0x5f9859,0x96d6f2,0x8e5e4a,0x56a9bd][style];
 const cliff=[0x8f6e7e,0x6c5d68,0x4979ae,0x52364c,0x566183][style];
 const trim=[0xffd367,0xffe588,0xe2faff,0xffa641,0x84fff2][style];
 for(let j=0;j<13;j++){
  let q=group(p);q.rotation.y=j*Math.PI*2/13;
  const r=1.79+.22*Math.sin(j*4.61),height=.815+.492*Math.cos(j*2.415);
  const rock=mesh(q,'oct',()=>new T.OctahedronGeometry(),j%3?cliff:0x886677,0,-.678,r,.748,height,.551);
  rock.rotation.x=.163+j%4*.063;
  if(cold||j%3===1){
   const stalactite=cyl(q,j%2?trim:land,0,-.756,2.289,.187,.847+j%4*.179,5,1.332);
   stalactite.rotation.z=.067*Math.sin(j);
   mesh(q,'oct',()=>new T.OctahedronGeometry(),trim,0,-1.43-.088*(j%4),2.318,.143,.336,.151)
  }
  if(gear){
   const tooth=box(q,j%2?alloy:cedarRed,0,-.168,2.611,.616,.327,.42);
   ball(q,0xffe588,0,-.174,2.832,.081)
  }else{
   const bump=ball(q,j%3===0?trim:land,0,-.182,2.402,.571,.232,.29);
   bump.rotation.z=.168*Math.sin(j);
   if(j%4===0||sea)for(let h=0;h<3;h++){
    let blade=form(q,'leaf',h%2?trim:land,(h-1)*.114,.13,2.297,.111,.318+.14*(h%2),.12,(1-h)*.45);
    blade.rotation.x=.37
   }
  }
 }
 ring(p,gear?alloy:land,0,-.419,0,2.398,.091);
 ring(p,trim,0,-.529,0,2.241,.043);
 if(gear){
  cyl(p,walnut,0,-1.761,0,1.21,.3,14,1.307);cyl(p,alloy,0,-2.01,0,.946,.2,14,1.18);
  cyl(p,copper,0,-2.246,0,.592,.285,14,1.194)
 }
 if(cold||sea){
  for(const t of [-1,1]){
   for(let j=0;j<4;j++){
    const r=group(p);r.rotation.y=t*(.476+.077*j);
    const h=1.18+.306*(j%3);
    form(r,'drop',j%2?0x9aedf0:0xb8f7fc,0,-h+.093,2.57,.136,h,.156,Math.PI);
    ball(r,ivory,0,.053,2.501,.239,.128,.318);
    form(r,'drop',trim,0,-2*h-.269,2.57,.083,.181,.079)
   }
  }
 }
 if(style===1)for(let t of [-1,1]){
  const bush=group(p,t*1.98,.074,.982);
  for(let j=0;j<3;j++){
   const h=.533+.237*(j%2);
   form(bush,'drop',j%2?0x36835b:0x65b542,(j-1)*.223,h*.53,.151*j,.347,h,.363,-.33*(j-1));
   ball(bush,0xffae4e,(j-1)*.23,h*.67,.151*j+.317,.095)
  }
 }
 const jewel=mesh(p,'oct',()=>new T.OctahedronGeometry(),trim,0,-2.557,0,.487,.674,.488);
 ring(p,alloy,0,-2.544,0,.596,.047);
 return ornamentMesh(p,'stone',.25)
}
const flightKits=Array.from({length:5},(_,style)=>terrainKit(style));
for(let i=0;i<levels.length;i++){
 for(let tile of levels[i].children){
  if(!tile.isGroup||Math.abs(tile.position.x)<5)continue;
  const art=flightKits[wingStyles[i]].clone();
  art.rotation.y=tile.position.x<0?.2:-.2;tile.add(art)
 }
}
function festiveBurst(){
 const geo=new T.BufferGeometry(),anchors=[];
 for(let i=0;i<68;i++)anchors.push(0,0,0);
 geo.setAttribute('position',new T.Float32BufferAttribute(anchors,3).setUsage(T.DynamicDrawUsage));
 const s=new T.Points(geo,new T.PointsMaterial({size:.096,map:flare,transparent:true,blending:T.AdditiveBlending,depthWrite:false,color:0xffdf98}));
 s.frustumCulled=false;
 padStage.add(s);
 const gleam=new T.Sprite(new T.SpriteMaterial({map:flare,color:0xffcc52,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));
 gleam.position.set(0,.964,-.267);
 padStage.add(gleam);
 const effect=group(padStage);
 const starlets=[];
 for(let j=0;j<11;j++){
  const s=medallion(effect,0,0,0,.093,j%2?4:5,j%3?0xffcd46:0xffefac,.44);
  starlets.push(s)
 }
 return (u,t)=>{
  const v=u-1.05;
  const charge=smooth((u-.473)/.582);
  gleam.visible=charge>0&&v<1.34;
  if(gleam.visible){
   gleam.scale.setScalar(charge*(3.58+.12*Math.cos(t*42)+.85*Math.max(0,1-v*2)));
   gleam.material.opacity=charge*.68*(1-smooth(v/1.34))
  }
  s.visible=u>.466&&v<1.069;
  if(s.visible){
   const pos=geo.attributes.position;
   for(let j=0;j<pos.count;j++){
    const phase=j*2.39996+t*.81;
    const a=(j*.177+u*1.2)%1;
    const r=.52+.29*Math.sin(Math.PI*a)+Math.max(0,v)*(j%4+.54);
    pos.setXYZ(j,r*Math.sin(phase),a*1.823+Math.max(0,v)*(.93+j%4),r*Math.cos(phase))
   }
   pos.needsUpdate=true;
   s.material.opacity=charge*(1-smooth(v/1.069))
  }
  effect.visible=v>0&&v<1.855;
  if(effect.visible)for(let j=0;j<starlets.length;j++){
   const a=j*2.39996+t*.446,k=j%4,star=starlets[j];
   const len=.413+(1-Math.exp(-5*v))*(1.035+k*.189);
   star.position.set(Math.sin(a)*len,.517+v*(3.587+k*.716)-2.439*v*v,.427*Math.cos(a)*len);
   star.rotation.set(.11*Math.cos(a),.29*Math.sin(a),a+v*2.36);
   star.scale.setScalar(.115*(1-smooth((v-.44)/1.249))*(.72+.23*Math.sin(9*t+j)))
  }
 }
}
const sparkleHatch=festiveBurst();
// Landmarks on the first ten worlds are seen at the closest range.
function skyline(w){
 let terrain=new T.Group();
 const p=terrain;
 if(w===0){
  for(let t of [-1,1]){
   const bush=group(p,1.462*t,.113,1.162);
   for(let j=0;j<3;j++){
    const x=.41*j-.332;
    cyl(bush,ivory,x,.241,0,.109,.578,8,.79);
    form(bush,'bread',j===1?0xffba64:0xf4513e,x,.552,0,.288,.226,.272);
    for(let k=-1;k<=1;k++)ball(bush,ivory,x+k*.123,.564,.22-.04*k*k,.051)
   }
  }
  for(let j=0;j<5;j++)borderBloom(p,(j-2)*.524,.29,1.887,.216,j%2?ivory:0xffb43e,0)
 }else if(w===1){
  for(let x=-1;x<=1;x++){
   let h=x?2:3.7,tx=x*1.31;
   for(let i=0;i<3;i++){
    const y=h-.278-i*.644;
    box(p,0x99596e,tx,y,.63,.239,.418,.064);disc(p,0x5f90ab,tx,y+.139,.656,.12,.067,12)
   }
   ring(p,gold,tx,h,.008,.714,.087);ring(p,0xe39451,tx,.31,0,.691,.078);
   cyl(p,0xffd245,tx,h+1.643,0,.035,.826,8);box(p,0xff7961,tx+.276,h+1.923,0,.54,.291,.094)
  }
 }else if(w===2){
  for(let i=-2;i<=2;i++){
   const h=.542+(i%2===0?.621:.109);
   mesh(p,'oct',()=>new T.OctahedronGeometry(),i%2?0xc6f7ff:0x587ce2,i*.719,h,1.253,.46,h*1.326,.491).rotation.z=-i*.39;
   medallion(p,i*.721,h,1.728,.199,4,0xf9fdff)
  }
 }else if(w===3){
  for(let i=0;i<11;i++){
   const q=group(p);q.rotation.y=2*Math.PI*i/11;
   const h=1.22+.814*Math.cos(i*3.17);
   beam(q,0xff900a,[0,2.88,1.064],[.183,2.85-h,1.302+h*.41],.163,.205);
   form(q,'drop',0xff5126,.183,2.8-h,1.282+h*.44,.182,.346,.157)
  }
  ring(p,0xffbe2f,0,2.884,0,1.284,.149)
 }else if(w===4){
  for(let j=0;j<3;j++)ring(p,j%2?0xff79b8:0x75faff,0,2,0,2.442+j*.459,.041).rotation.z=.41;
  for(let j=0;j<11;j++){
   let x=Math.sin(j*2.399)*1.27,y=Math.cos(j*1.68)*1.05;
   ball(p,0xb6a6ff,x,2+y,Math.sqrt(1.94**2-x*x-y*y)-.092,.254)
  }
  ball(p,0xffd478,1.933,4.311,.622,.501)
 }else if(w===5){
  for(let j=-1;j<=1;j++){
   for(const y of [.152,.447,3.226,3.537])cyl(p,y<.23||y>3.53?copper:brassLite,j*1.37,y,0,.511,.185,12);
   for(let i=-1;i<=1;i++)cyl(p,0xe9cc99,j*1.37+i*.193,1.826,.329-.042*i*i,.055,2.557,8)
  }
  box(p,0x934921,0,3.851,1.028,4.181,.29,.064);
  for(let i=-5;i<=5;i++)medallion(p,i*.38,3.84,1.112,.118,4,brassLite);
  rimFront(p,brassLite,0,5.044,-.032,1.197,.056);
  for(let i=-4;i<=4;i++){
   let r=group(p,0,5.044,0);r.rotation.z=i*.431;
   form(r,'drop',alloy,0,1.446,.033,.109,.258,.101)
  }
  medallion(p,0,5.05,1.031,.516,6,0xffed8d)
 }else if(w===6){
  for(let side of [-1,1]){
   cyl(p,0xca4937,side*1.312,1.262,1.086,.147,2.614,12);
   cyl(p,0x58364e,side*1.312,.321,1.086,.168,.517,12);
   form(p,'bread',0xffbb6f,side*1.711,2.161,1.096,.215,.31,.211)
  }
  box(p,0xd04b38,0,2.181,1.089,3.235,.148,.256);
  box(p,0x6c3746,0,2.694,1.089,4.089,.233,.481);medallion(p,0,2.404,1.333,.219,5,gold)
 }else if(w===7){
  for(let j=-2;j<=2;j++)for(let t of [-1,1]){
   let x=.78*j,h=1.733+j*.277;
   let cor=group(p,x,h,0);cor.rotation.z=-t*.671;
   cyl(cor,j%2?0xff8d81:0xffb9ac,0,.313,0,.104,.834,9);
   ball(cor,0xfde8be,0,.77,0,.137)
  }
  for(let i=-3;i<=3;i++){
   let q=group(p,0,.139,1.141);q.rotation.z=i*.356;
   form(q,'petal',i%2?0xe2b1ff:ivory,0,.492,0,.273,.586,.163)
  }
 }else if(w===8){
  for(let i=-1;i<=1;i++){
   const tower=group(p,i*1.229,0,0);
   for(let t of [-1,1])box(tower,gold,t*.439,1.331,.745,.061,2.616,.054);
   for(let j=0;j<3;j++)roundedPanel(tower,0x8ae8ff,0,.677+j*.681,.752,.549,.324,.066);
   box(tower,0x282d5f,0,3.374-Math.abs(i),0,1.32,.246,1.628)
  }
 }else{
  for(let i=-4;i<=4;i++){
   let m=group(p,0,1,.294);m.rotation.z=i*.377;medallion(m,0,2.666,0,i%2?.149:.278,4,ivory)
  }
  for(let t of [-1,1])for(let j=0;j<4;j++)ball(p,ivory,t*(1.49+.29*j),.489+.228*Math.sin(j*3.85),.587,.5)
 }
 return ornamentMesh(p,'stone',.324)
}
for(let i=0;i<10;i++){
 const accents=skyline(i);
 for(let tile of levels[i].children)if(tile.isGroup&&Math.abs(tile.position.x)>5)tile.add(accents.clone())
}

yardTag.style.pointerEvents='auto';yardTag.style.cursor='pointer';yardTag.onclick=()=>dialog(false);flight.visible=false;browsingOnly=true;breeze(0);homeCam();ui();$('account').onclick=()=>portal();portal(true);addEventListener('pagehide',save);
function openExhibitLink(){if(location.hash==='#gallery'&&$('portal').open)showMuseum()}
addEventListener('hashchange',openExhibitLink);openExhibitLink();
function render(t){let dt=Math.min(.1,(t-previous)/1000);previous=t;
 if(exhibit.open){if(!document.hidden)showcaseTick(t);requestAnimationFrame(render);return}
 if(document.hidden){requestAnimationFrame(render);return}
if($('portal').open||$('modal').open&&!$('photo')&&!$('tryLook')){
 if(t-lastStill<240){requestAnimationFrame(render);return}
 lastStill=t;
 if($('portal').open){const idle=t*.001;breeze(idle);if(held)bobEgg(held,idle)}
}
tune((t-lastSample)/1000,t);lastSample=t;if(!document.hidden&&!$('portal').open&&!$('modal').open){now+=dt;elapsed+=dt;if(elapsed>=1){elapsed--;let paid=income();if(paid){g.money=roundCoins(g.money+paid);$('money').textContent=compact(g.money);save()}}scene.fog.density=f&&!f.garden?0:.019;if(f){edgeX=edgeY=0;vertical(dt,padFloor());cam.position.y=1.79+player.position.y;fly(dt)}else{walk(dt);breeze(now)}}if($('modal').open&&$('photo')){let u=(t-opened)/1000;display.rotation.y=turn+(dragging===null?.33*Math.sin(u*1.6):0);display.children[0].userData.pose(u+1);previewer.render(showcase,lens)}else renderer.render(scene,cam);requestAnimationFrame(render)}
requestAnimationFrame(render)

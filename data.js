// Trum Cuoi: everything that is content or a number to tune. Rules are in core.js.
const EVO=[['Nhóc quỷ',1],['Lính lác',10],['Kẻ cướp',25],['Chiến binh',45],['Đấu sĩ',70],['Hiệp sĩ quỷ',95],['Kỵ sĩ xương',120],['Sát thủ đêm',145],['Băng quỷ',170],['Tướng quỷ',195],['Long quỷ',220],['Lôi quỷ',245],['Quỷ vương',270],['Ma Vương',315,1],['Ma Thần',365,5]];
const EVO_MUL=[1,1.5,2.2,3.1,4.2,5.6,7.3,9.3,11.7,14.5,18,22,27,40,70],CLEAVE=[.4,.45,.5,.55,.6,.65,.7,.7,.75,.75,.8,.8,.85,.9,1];
// hp, atk, seconds between hits, reach, reward; flags explain the trick in the foe book
const MOBS={
 ga:{n:'Gà',hp:1,atk:1,cd:1.5,reach:20,rw:1,t:'Yếu nhưng ra cả bầy'},
 heo:{n:'Heo con',hp:2.3,atk:.9,cd:2,reach:26,rw:1.7,t:'Trâu máu, húc thẳng'},
 cho:{n:'Chó giữ nhà',hp:.9,atk:.7,cd:.8,reach:28,rw:1.3,fast:1,t:'Chạy nhanh, cắn liên tục'},
 bu:{n:'Bù nhìn rơm',hp:2,atk:1.9,cd:2.5,reach:30,rw:1.9,still:1,t:'Đứng yên, xoay quét đau'},
 nong:{n:'Nông dân',hp:1.5,atk:1.3,cd:1.7,reach:40,rw:1.8,t:'Chĩa dài, đâm từ xa hơn'},
 cung:{n:'Cung thủ',hp:.8,atk:1.4,cd:2.2,reach:118,rw:1.9,shot:'arrow',t:'Yếu máu, bắn từ xa'},
 gac:{n:'Lính gác',hp:1.7,atk:1.2,cd:1.6,reach:38,rw:2.2,shield:1,t:'Khiên đỡ nhát đầu tiên'},
 slime:{n:'Slime Lá',hp:1.3,atk:.9,cd:1.6,reach:26,rw:1.1,t:'Nhảy đè lên người'},
 soi:{n:'Sói Xám',hp:1,atk:.9,cd:.9,reach:30,rw:1.4,fast:1,t:'Đi theo bầy, rất nhanh'},
 nam:{n:'Nấm Độc',hp:1.6,atk:1.2,cd:2,reach:44,rw:1.6,poison:1,t:'Bào tử độc, mất máu dần'},
 ong:{n:'Ong Khổng Lồ',hp:.8,atk:1.1,cd:1.2,reach:30,rw:1.5,fast:1,poison:1,t:'Bay nhanh, chích có độc'},
 tieuphu:{n:'Tiều Phu',hp:2,atk:1.8,cd:2.2,reach:38,rw:2.2,t:'Rìu chậm mà đau'},
 doi:{n:'Dơi Hang',hp:.8,atk:.9,cd:1,reach:28,rw:1.3,fast:1,leech:1,t:'Cắn để tự hồi máu'},
 nhenda:{n:'Nhện Đá',hp:1.5,atk:1,cd:1.8,reach:50,rw:1.7,t:'Nhả tơ từ xa'},
 nguoida:{n:'Người Đá',hp:3.2,atk:1.1,cd:2.2,reach:30,rw:2.2,shield:1,t:'Giáp dày, lì nhất hang'},
 thomo:{n:'Thợ Mỏ',hp:1.5,atk:1.5,cd:1.6,reach:36,rw:1.9,t:'Cuốc mạnh tay'},
 boxuong:{n:'Bộ Xương',hp:1.1,atk:1.2,cd:1.4,reach:34,rw:1.8,revive:1,t:'Chết rồi đứng dậy một lần'},
 bocap:{n:'Bọ Cạp',hp:1.5,atk:1.3,cd:1.6,reach:36,rw:1.7,poison:1,t:'Đuôi có độc'},
 ran:{n:'Rắn Hổ Mang',hp:1,atk:1.5,cd:1.3,reach:34,rw:1.7,poison:1,t:'Mổ nhanh, độc nặng'},
 xuongrong:{n:'Xương Rồng',hp:2.4,atk:1,cd:2.2,reach:56,rw:2,still:1,thorn:1,t:'Chém vào là bị gai đâm lại'},
 xacuop:{n:'Xác Ướp',hp:2.2,atk:1.1,cd:1.9,reach:46,rw:1.9,t:'Quăng băng từ xa'},
 cuop:{n:'Cướp Sa Mạc',hp:1.4,atk:1.5,cd:1.3,reach:36,rw:2.6,fast:1,steal:1,t:'Chém trúng là mất ít vàng'},
 giapsat:{n:'Lính Giáp Sắt',hp:2.6,atk:1.3,cd:1.7,reach:36,rw:2.3,shield:1,t:'Khiên to, giáp dày'},
 phapsu:{n:'Pháp Sư',hp:.9,atk:2,cd:2.4,reach:112,rw:2.3,shot:'orb',t:'Cầu phép từ xa, rất đau'},
 quyda:{n:'Quỷ Đá',hp:2,atk:1.4,cd:1.6,reach:34,rw:2,t:'Tượng đá biết bay'},
 sachma:{n:'Sách Ma',hp:1,atk:1.5,cd:1.7,reach:92,rw:2,shot:'page',t:'Bắn trang giấy'},
 kybinh:{n:'Kỵ Binh',hp:2.2,atk:1.7,cd:1.7,reach:48,rw:2.6,fast:1,t:'Phi ngựa đâm thương'},
 canhcut:{n:'Chim Cánh Cụt',hp:1.1,atk:1,cd:1.3,reach:26,rw:1.5,t:'Lạch bạch cả đàn'},
 cao:{n:'Cáo Tuyết',hp:1,atk:1.2,cd:.9,reach:30,rw:1.7,fast:1,t:'Lao nhanh trên tuyết'},
 tuyet:{n:'Người Tuyết',hp:2.3,atk:1.4,cd:2.1,reach:100,rw:2,shot:'snowball',t:'Ném bóng tuyết'},
 yeubang:{n:'Yêu Băng',hp:1.4,atk:1.7,cd:1.7,reach:40,rw:2.1,t:'Gai băng quay quanh người'},
 thosan:{n:'Thợ Săn',hp:1.8,atk:1.6,cd:1.6,reach:42,rw:2.2,t:'Giáo dài, dày dạn'},
 thienthan:{n:'Thiên Thần Nhỏ',hp:1,atk:1.6,cd:1.9,reach:116,rw:2.1,shot:'arrow',t:'Bắn tên từ trên không'},
 linhthien:{n:'Lính Thiên',hp:2.3,atk:1.6,cd:1.5,reach:42,rw:2.4,shield:1,t:'Giáp vàng, giáo dài'},
 may:{n:'Mây Giận',hp:1.6,atk:1.9,cd:1.9,reach:60,rw:2.2,t:'Giật sét xuống đầu'},
 kylan:{n:'Ngựa Một Sừng',hp:2,atk:1.8,cd:1.5,reach:46,rw:2.6,fast:1,t:'Húc nhanh như gió'},
 mat:{n:'Mắt Thần',hp:1.7,atk:2.2,cd:2.2,reach:108,rw:2.6,shot:'bolt',t:'Tia sáng từ xa'},
 cua:{n:'Cua Đá',hp:2.4,atk:1.5,cd:1.6,reach:34,rw:2.3,shield:1,t:'Mai cứng đỡ nhát đầu'},
 sua:{n:'Sứa Điện',hp:1.2,atk:2,cd:2,reach:104,rw:2.3,shot:'bolt',t:'Phóng điện từ xa'},
 canoc:{n:'Cá Nóc',hp:1.7,atk:1.7,cd:1.7,reach:36,rw:2.2,thorn:1,poison:1,t:'Phồng lên là đầy gai độc'},
 camap:{n:'Cá Mập',hp:2,atk:2,cd:1.1,reach:40,rw:2.7,fast:1,leech:1,t:'Ngửi thấy máu là lao tới'},
 nguoica:{n:'Người Cá',hp:2.1,atk:1.8,cd:1.5,reach:44,rw:2.5,t:'Đinh ba dài, đánh theo đội'},
 quylun:{n:'Quỷ Lùn',hp:1.4,atk:1.9,cd:1.2,reach:42,rw:2.3,steal:1,t:'Họ hàng xa, nhưng không nhận nhau'},
 cholua:{n:'Chó Lửa',hp:1.5,atk:1.8,cd:.9,reach:32,rw:2.4,fast:1,t:'Lửa cháy trên lưng, chạy rất nhanh'},
 daulau:{n:'Đầu Lâu Lửa',hp:1.3,atk:2.3,cd:1.9,reach:96,rw:2.5,shot:'fball',t:'Nhổ cầu lửa'},
 honma:{n:'Hồn Ma',hp:1.6,atk:1.9,cd:1.5,reach:36,rw:2.5,revive:1,leech:1,t:'Tan rồi lại hiện'},
 quycanh:{n:'Quỷ Canh Cổng',hp:3,atk:2.1,cd:1.7,reach:42,rw:3,shield:1,t:'Ngày xưa từng đuổi nhóc quỷ ra khỏi cổng'},
 ech:{n:'Ếch Độc',hp:1.8,atk:1.9,cd:1.6,reach:56,rw:2.5,poison:1,t:'Lưỡi dài, có độc'},
 muoi:{n:'Muỗi Vằn',hp:1.1,atk:1.7,cd:.8,reach:32,rw:2.4,fast:1,leech:1,t:'Ngủ không được vì nó'},
 oc:{n:'Ốc Sên',hp:3.4,atk:1.6,cd:2.1,reach:60,rw:2.8,shield:1,poison:1,t:'Chậm, lì, phun nhớt'},
 casau:{n:'Cá Sấu',hp:2.6,atk:2.4,cd:1.5,reach:40,rw:3,t:'Nằm im như khúc gỗ'},
 badong:{n:'Bà Đồng',hp:1.5,atk:2.6,cd:2.1,reach:108,rw:3,shot:'orb',poison:1,t:'Nấu canh ếch rất ngon'},
 banhrang:{n:'Bánh Răng',hp:1.7,atk:2.2,cd:.9,reach:30,rw:2.7,fast:1,thorn:1,t:'Lăn hoài không mệt'},
 maybay:{n:'Máy Bay Soi',hp:1.4,atk:2.4,cd:1.8,reach:112,rw:2.8,shot:'bolt',t:'Quay lén từ trên cao'},
 nhenmay:{n:'Nhện Máy',hp:2.2,atk:2.1,cd:1.4,reach:48,rw:2.8,revive:1,t:'Tự lắp lại chính nó'},
 phao:{n:'Pháo Tự Hành',hp:3,atk:3,cd:2.6,reach:116,rw:3.2,shot:'fball',still:1,t:'Đứng một chỗ nã pháo'},
 linhmay:{n:'Lính Máy',hp:3,atk:2.2,cd:1.5,reach:40,rw:3.1,shield:1,t:'Bíp bíp, xóa mục tiêu'},
 nguoixanh:{n:'Người Xanh',hp:1.7,atk:2.6,cd:1.8,reach:106,rw:3,shot:'bolt',t:'Tới trong hòa bình, nó nói vậy'},
 diabay:{n:'Đĩa Bay',hp:2,atk:2.3,cd:1.7,reach:34,rw:3,leech:1,t:'Hút bò, hút luôn cả máu'},
 thienthach:{n:'Thiên Thạch',hp:2.6,atk:2.9,cd:1.5,reach:32,rw:3.1,fast:1,t:'Từng làm khủng long tuyệt chủng'},
 chovutru:{n:'Chó Vũ Trụ',hp:2,atk:2.4,cd:.8,reach:32,rw:3,fast:1,revive:1,t:'Ngoan, nếu có xương'},
 phihanhgia:{n:'Phi Hành Gia',hp:3.2,atk:2.4,cd:1.6,reach:46,rw:3.3,shield:1,t:'Cắm cờ lên đầu người ta'},
 boloi:{n:'Bọ Lỗi',hp:2.2,atk:2.5,cd:1,reach:32,rw:3.2,fast:1,poison:1,t:'Không phải lỗi, là tính năng'},
 contro:{n:'Con Trỏ',hp:1.8,atk:3,cd:1.3,reach:36,rw:3.2,fast:1,t:'Bấm đúp là đau gấp đôi'},
 quangcao:{n:'Quảng Cáo',hp:2.6,atk:2.4,cd:1.6,reach:40,rw:3.3,revive:1,steal:1,t:'Tắt rồi lại hiện'},
 thungrac:{n:'Thùng Rác',hp:3.8,atk:2.5,cd:2,reach:96,rw:3.4,shot:'page',t:'Ném lại thứ bị xóa'},
 quygia:{n:'Nhóc Quỷ Giả',hp:2.8,atk:3.1,cd:1.2,reach:36,rw:3.6,leech:1,t:'Bản sao bị lỗi của chính mình'}};
// moves: slam = one ring, combo = three quick rings, charge = a shield to break, weak = spots to tap, adds = calls helpers
const BOSSES={
 vuaga:{n:'Vua Gà',hp:1,atk:1,cd:3.2,reach:48,bw:20,mv:['slam','sig','weak'],adds:0,t:'Nhảy lên giậm, rung cả sân'},
 bo:{n:'Bò Điên',hp:1.1,atk:1.1,cd:3,reach:50,bw:20,mv:['slam','sig','charge'],adds:0,t:'Cào đất, gồng rồi húc'},
 hiepsi:{n:'Hiệp Sĩ Ánh Sáng',hp:1.05,atk:1.1,cd:2.9,reach:56,bw:20,mv:['slam','sig','combo'],adds:1,t:'Chém ba nhát liền tay'},
 gau:{n:'Gấu Chúa',hp:1.1,atk:1.25,cd:2.9,reach:58,bw:24,mv:['slam','sig','weak','combo'],adds:0,t:'Đứng dựng lên cào'},
 cay:{n:'Thần Cây',hp:1.5,atk:1.05,cd:3.1,reach:60,bw:24,mv:['sig','slam','charge'],adds:1,t:'Gồng rễ, phải phá kịp'},
 nhenchua:{n:'Nữ Hoàng Nhện',hp:1.15,atk:1.15,cd:2.7,reach:72,bw:36,mv:['slam','sig','weak','combo'],adds:1,t:'Lộ trứng trên bụng, chạm vào đó'},
 phale:{n:'Khổng Lồ Pha Lê',hp:1.6,atk:1.2,cd:3.2,reach:74,bw:38,mv:['charge','sig','slam'],adds:0,t:'Khiên pha lê rất dày'},
 saucat:{n:'Sâu Cát',hp:1.2,atk:1.3,cd:2.8,reach:62,bw:28,mv:['slam','sig','weak'],adds:1,t:'Đớp liền hai phát'},
 anubis:{n:'Thần Anubis',hp:1.45,atk:1.3,cd:2.7,reach:56,bw:20,mv:['combo','sig','slam','weak'],adds:1,t:'Yếu máu là nổi điên'},
 rong:{n:'Rồng Đỏ',hp:1.4,atk:1.35,cd:2.9,reach:76,bw:40,mv:['slam','sig','weak','combo'],adds:0,t:'Hít hơi rồi phun lửa'},
 vua:{n:'Vua Loài Người',hp:1.7,atk:1.35,cd:2.5,reach:58,bw:20,mv:['combo','sig','charge','slam'],adds:1,t:'Trùm cuối của loài người'},
 yeti:{n:'Người Tuyết Khổng Lồ',hp:1.5,atk:1.45,cd:2.9,reach:64,bw:28,mv:['slam','sig','charge','weak'],adds:0,t:'Đấm băng mọc khắp sân'},
 mamut:{n:'Voi Ma Mút',hp:1.9,atk:1.35,cd:2.9,reach:84,bw:46,mv:['slam','sig','combo','weak'],adds:1,t:'Ngà quét cả đoàn quân'},
 daithiensu:{n:'Đại Thiên Sứ',hp:1.6,atk:1.5,cd:2.4,reach:58,bw:20,mv:['combo','sig','weak','charge'],adds:1,t:'Kiếm sáng, không cho nghỉ tay'},
 mattroi:{n:'Thần Mặt Trời',hp:2.2,atk:1.5,cd:2.5,reach:62,bw:28,mv:['slam','sig','combo','charge','sig'],adds:1,t:'Kẻ cuối cùng chắn đường'},
 bachtuoc:{n:'Bạch Tuộc Khổng Lồ',hp:1.8,atk:1.5,cd:2.5,reach:82,bw:42,mv:['slam','sig','combo','weak'],adds:1,t:'Tám vòi, đỡ không kịp đâu'},
 vuabien:{n:'Vua Biển',hp:2,atk:1.6,cd:2.4,reach:58,bw:20,mv:['charge','sig','slam','combo'],adds:1,t:'Không thích ai rơi vào nhà mình'},
 chobadau:{n:'Chó Ba Đầu',hp:2,atk:1.7,cd:2.3,reach:84,bw:42,mv:['combo','sig','slam','weak'],adds:0,t:'Giữ cổng, mỗi đầu một kiểu cắn'},
 quyvuong:{n:'Quỷ Vương Cũ',hp:2.8,atk:1.75,cd:2.1,reach:60,bw:20,mv:['combo','sig','charge','sig','slam','sig'],adds:1,t:'Kẻ từng cười cây gậy khô'},
 echtinh:{n:'Ếch Tinh',hp:2,atk:1.55,cd:2.8,reach:78,bw:36,mv:['slam','sig','weak','charge'],adds:1,t:'Nuốt trọn một con quỷ, không nhai'},
 mangxa:{n:'Mãng Xà Năm Đầu',hp:2.1,atk:1.6,cd:2.5,reach:82,bw:40,mv:['combo','sig','weak','slam'],adds:0,t:'Năm cái đầu, cái nào cũng đói'},
 comay:{n:'Cỗ Máy Hơi Nước',hp:2.5,atk:1.6,cd:2.8,reach:80,bw:38,mv:['charge','sig','slam','combo'],adds:0,t:'Chạy bằng than và tức giận'},
 hoangdemay:{n:'Hoàng Đế Máy',hp:2.2,atk:1.75,cd:2.3,reach:60,bw:20,mv:['combo','sig','slam','weak'],adds:1,t:'Tính trước được 100 nước đi'},
 mengoai:{n:'Mẹ Ngoài Hành Tinh',hp:2.3,atk:1.7,cd:2.6,reach:80,bw:38,mv:['slam','sig','weak','charge'],adds:1,t:'Đọc được ý nghĩ trong đầu'},
 hoden:{n:'Hố Đen',hp:2.7,atk:1.8,cd:2.6,reach:70,bw:34,mv:['sig','slam','charge','combo'],adds:0,t:'Nuốt cả ánh sáng, mời ăn thêm quỷ'},
 manxanh:{n:'Màn Hình Xanh',hp:2.5,atk:1.85,cd:2.5,reach:80,bw:40,mv:['slam','sig','combo','charge'],adds:1,t:'Đã xảy ra sự cố. Sự cố là m'},
 nguoiviet:{n:'Người Viết Game',hp:3,atk:2,cd:2.2,reach:60,bw:20,mv:['sig','combo','weak','sig','charge','slam'],adds:1,t:'Người đã viết ra chính nhóc quỷ'},
 bong:{n:'Bóng của chính mình',hp:1.1,atk:1.1,cd:2.6,reach:54,bw:16,mv:['slam','sig','combo'],adds:0,t:'Hạ nó để lên dạng mới'}};
// how hard the tricks are: speed = base + reg per region + nth per repeat + mad, never over cap (or its own limit); pain multiplies every hit from a miss, one trick never takes more than most of full health
const SIGT={base:1.15,reg:.07,nth:.2,mad:.2,cap:2.5,pain:1.6,most:.9,heal:.012,hatch:3,lim:{mash:1.6,rise:1.6,fall:1.4},duel:.4};
// one trick per boss. k is how it is played:
// objs = tap things before they go off, pick = find the right one, order = tap in order, bar = stop the pointer, mash = tap fast,
// hold = keep a finger down, release = let go at the right moment, duel = wait for the signal, rush = block a charge, beat = tap each ring
const SIGS={
 vuaga:{k:'objs',n:'Ổ Trứng',h:'Đập trứng trước khi nở!',sp:'x_egg',num:4,life:3.4,miss:'hatch'},
 bo:{k:'rush',n:'Húc Xuyên Sân',h:'Nó lao tới thì chạm!',num:1,v:250},
 hiepsi:{k:'order',n:'Ấn Ánh Sáng',h:'Chạm theo số 1, 2, 3',num:3,show:1,sp:'s2'},
 gau:{k:'mash',n:'Ôm Chặt',h:'Chạm liên tục để thoát!',need:13,T:4},
 cay:{k:'objs',n:'Quả Hồi Sinh',h:'Hái quả, không nó hồi máu!',sp:'x_fruit',num:4,life:6,all:1,miss:'heal'},
 nhenchua:{k:'objs',n:'Kén Tơ',h:'Bị trói! Chạm đứt từng sợi',sp:'x_strand',num:5,life:4.6,all:1,bind:1,miss:'hit'},
 phale:{k:'order',n:'Mạch Pha Lê',h:'Đập từ cái nhỏ nhất',num:4,show:0,sp:'s6',grow:1},
 saucat:{k:'pick',n:'Chui Xuống Cát',h:'Ụ nào rung mạnh nhất?',num:3,hide:1,sp:'x_mound'},
 anubis:{k:'bar',n:'Cân Linh Hồn',h:'Dừng kim ở vùng sáng, 3 lần',need:3},
 rong:{k:'hold',n:'Biển Lửa',h:'GIỮ TAY trên màn hình để chắn!',T:3.4},
 vua:{k:'duel',n:'Rút Kiếm',h:'Chờ hiện CHÉM rồi mới chạm',win:.62},
 yeti:{k:'objs',n:'Mưa Băng',h:'Chạm vỡ băng trước khi rơi trúng!',sp:'x_ice',num:6,life:2.1,fall:1,gap:.42,miss:'hit'},
 mamut:{k:'rush',n:'Ba Lượt Giày Xéo',h:'Chặn đủ ba lượt!',num:3,v:210},
 daithiensu:{k:'pick',n:'Ảo Ảnh',h:'Nhìn kỹ, đâu là thật?',num:3,hide:1,swap:1},
 mattroi:{k:'order',n:'Trí Nhớ Mặt Trời',h:'Nhớ thứ tự sáng rồi chạm lại',num:4,show:0,mem:1,sp:'s14'},
 bachtuoc:{k:'objs',n:'Mực Đen',h:'Đập vòi ló lên trong mực!',sp:'s15',num:7,life:1.5,gap:.5,rise:1,ink:1,miss:'hit'},
 vuabien:{k:'release',n:'Sóng Dâng',h:'Giữ tay, thả ra khi vào vùng sáng',need:2},
 chobadau:{k:'beat',n:'Ba Hàm',h:'Đầu nào sáng thì chạm đầu đó',num:7},
 quyvuong:{k:'mix',of:['duel','bar','pick','hold','order']},
 echtinh:{k:'mash',n:'Nuốt Trọn',h:'Trong bụng nó! Chạm liên tục!',need:13,T:4.6},
 mangxa:{k:'beat',n:'Năm Cái Đầu',h:'Đầu nào sáng thì chạm đầu đó',num:9,hs:5},
 comay:{k:'bar',n:'Van Hơi Nước',h:'Xả van ở vùng sáng, 4 lần',need:4},
 hoangdemay:{k:'order',n:'Mật Mã',h:'Nhớ thứ tự sáng rồi chạm lại',num:5,show:0,mem:1,sp:'s22'},
 mengoai:{k:'pick',n:'Thôi Miên',h:'Nhìn kỹ, đâu là thật?',num:3,hide:1,swap:1},
 hoden:{k:'hold',n:'Hút Vào Hư Không',h:'GIỮ TAY để bám trụ!',T:4.2,suck:1},
 manxanh:{k:'objs',n:'Bão Quảng Cáo',h:'Tắt hết quảng cáo!',sp:'x_pop',num:8,life:1.8,gap:.42,rise:1,miss:'hit'},
 nguoiviet:{k:'mix',of:['v1','v2','v3','v4','v5','v6','v7']},
 bong:{k:'duel',n:'Đấu Tay Đôi',h:'Chờ hiện CHÉM rồi mới chạm',win:.7}};
const MIXED={v1:{k:'duel',n:'Xóa File',h:'Chờ hiện CHÉM rồi mới chạm',win:.46},v2:{k:'objs',n:'Thả Bọ',h:'Đập hết bọ!',sp:'x_pop',num:9,life:1.7,gap:.38,rise:1,miss:'hit'},v3:{k:'order',n:'Dòng Lệnh',h:'Nhớ thứ tự sáng rồi chạm lại',num:5,show:0,mem:1,sp:'s26'},v4:{k:'release',n:'Đang Tải',h:'Giữ tay, thả ra khi vào vùng sáng',need:3},v5:{k:'mash',n:'Treo Máy',h:'Chạm liên tục cho hết treo!',need:14,T:4.7},v6:{k:'pick',n:'Sao Chép, Dán',h:'Nhìn kỹ, đâu là thật?',num:3,hide:1,swap:1},v7:{k:'bar',n:'Chỉnh Số Liệu',h:'Dừng kim ở vùng sáng, 3 lần',need:3},duel:{k:'duel',n:'Chém Hay Chết',h:'Chờ hiện CHÉM rồi mới chạm',win:.5},bar:{k:'bar',n:'Phán Xét',h:'Dừng kim ở vùng sáng, 3 lần',need:3},pick:{k:'pick',n:'Ba Cái Bóng',h:'Nhìn kỹ, đâu là thật?',num:3,hide:1,swap:1},hold:{k:'hold',n:'Lửa Địa Ngục',h:'GIỮ TAY để chắn!',T:3.4},order:{k:'order',n:'Nghi Lễ Cũ',h:'Nhớ thứ tự sáng rồi chạm lại',num:4,show:0,mem:1,sp:'s18'}};
const REGIONS=[
 {n:'Trang Trại',s:'Bắt đầu từ mấy con gà',e:'fire',m:['ga','heo','cho','bu','nong','cung','gac'],b:{3:'vuaga',6:'bo',10:'hiepsi'}},
 {n:'Rừng Già',s:'Cả khu rừng đang ngủ',e:'poison',m:['slime','soi','nam','ong','tieuphu'],b:{5:'gau',10:'cay'}},
 {n:'Hang Sâu',s:'Có tiếng lạo xạo trong bóng tối',e:'dark',m:['doi','nhenda','thomo','nguoida','boxuong'],b:{5:'nhenchua',10:'phale'}},
 {n:'Sa Mạc',s:'Nóng gần bằng địa ngục',e:'bolt',m:['bocap','ran','xuongrong','xacuop','cuop'],b:{5:'saucat',10:'anubis'}},
 {n:'Lâu Đài',s:'Vua loài người chờ sẵn',e:'fire',m:['giapsat','phapsu','quyda','sachma','kybinh'],b:{5:'rong',10:'vua'}},
 {n:'Núi Tuyết',s:'Lạnh tới sừng cũng run',e:'ice',m:['canhcut','cao','tuyet','yeubang','thosan'],b:{5:'yeti',10:'mamut'}},
 {n:'Thiên Đình',s:'Quỷ mà lên được tới trời',e:'light',m:['thienthan','linhthien','may','kylan','mat'],b:{5:'daithiensu',10:'mattroi'}},
 {n:'Đáy Biển',s:'Bị ném từ trời xuống biển',e:'ice',m:['cua','sua','canoc','camap','nguoica'],b:{5:'bachtuoc',10:'vuabien'}},
 {n:'Địa Ngục',s:'Về nhà đòi lại ngai',e:'dark',m:['quylun','cholua','daulau','honma','quycanh'],b:{5:'chobadau',10:'quyvuong'}},
 {n:'Đầm Lầy Ma',s:'Có ai đang nấu canh',e:'poison',m:['ech','muoi','oc','casau','badong'],b:{5:'echtinh',10:'mangxa'}},
 {n:'Thành Máy',s:'Cả thành phố không có một người',e:'bolt',m:['banhrang','maybay','nhenmay','phao','linhmay'],b:{5:'comay',10:'hoangdemay'}},
 {n:'Vũ Trụ',s:'Ở đây không ai nghe thấy quỷ hét',e:'light',m:['nguoixanh','diabay','thienthach','chovutru','phihanhgia'],b:{5:'mengoai',10:'hoden'}},
 {n:'Thế Giới Lỗi',s:'Ơ, chỗ này chưa vẽ xong mà',e:'dark',m:['boloi','contro','quangcao','thungrac','quygia'],b:{5:'manxanh',10:'nguoiviet'}}];
// some stages have a rule of their own
const MODS=[{n:'Cuồng Phong',d:'Quái nhanh gấp rưỡi, vàng thêm 60%',sp:1.5,gold:1.6},{n:'Mưa Vàng',d:'Vàng gấp đôi, quái trâu hơn',gold:2,hp:1.25},{n:'Khổng Lồ',d:'Quái ít mà to, rớt đồ gấp 4',hp:2,atk:1.5,cnt:.55,sc:1.35,gold:1.9,drop:4},{n:'Bầy Đàn',d:'Quái đông gấp rưỡi nhưng yếu hơn',cnt:1.5,hp:.7},{n:'Hồn Ám',d:'Linh hồn gấp đôi, quái đánh đau hơn',soul:2,atk:1.35},{n:'Trăng Máu',d:'Chí mạng đau gấp rưỡi cho cả hai bên',cd:1.5,atk:1.4,gold:1.3}];
const modOf=n=>n>10&&[2,4,7,9].includes((n-1)%10+1)?MODS[(n*7+Math.floor(n/10)*3)%MODS.length]:null;
// the boss of the day: sixty seconds, the harder the blows the better the prize
const RAID=['gau','nhenchua','rong','yeti','bachtuoc','mamut','chobadau','phale','mattroi','echtinh','comay','mengoai','manxanh'],RAIDT=[.1,.25,.5,1,2,4,8,16,32,64];
// the farm is written by hand, the other regions are mixed from their own foes
const FARM=[['ga4','ga6','ga8'],['ga7','ga6 heo1','heo3 ga4'],['cho5','ga5 cho4','ga6'],['ga9 heo2','cho6 ga4','bu2 ga7'],['bu2 cho5','heo4 ga5','bu3 ga8'],['nong5','nong5 cho4','heo3'],['nong6 cho3','cho10','nong7 bu3'],['cung3 nong5','cung4 cho6','nong7 cung4'],['gac5 ga4','gac5 cung4','gac6 nong4 cung3'],['gac6 cung4','nong6 gac5','gac3']];
// stolen from bosses, in the order they are met
const SKILLS=[
 {n:'Giậm Đất',b:'vuaga',cd:8,mul:2.5,stun:1.2,k:'wave',d:'Đánh cả hàng, choáng 1 giây'},
 {n:'Cú Húc',b:'bo',cd:11,mul:4,stun:.5,push:26,k:'dash',d:'Lao tới, hất văng cả hàng'},
 {n:'Kiếm Ánh Sáng',b:'hiepsi',cd:16,mul:8,k:'beam',d:'Cột sáng chém trúng tất cả'},
 {n:'Vuốt Gấu',b:'gau',cd:9,mul:5.5,near:5,k:'claw',d:'Cào nát 5 con gần nhất'},
 {n:'Rễ Đâm',b:'cay',cd:14,mul:5,stun:2.2,k:'root',d:'Rễ mọc khắp sân, trói 2 giây'},
 {n:'Tơ Trói',b:'nhenchua',cd:15,mul:3,stun:3.5,k:'web',d:'Trói chặt tất cả 3,5 giây'},
 {n:'Gai Pha Lê',b:'phale',cd:13,mul:10,k:'crystal',d:'Pha lê mọc thành hàng'},
 {n:'Nuốt Chửng',b:'saucat',cd:17,mul:22,near:1,heal:.18,k:'bite',d:'Đớp 1 con, hồi 18% máu'},
 {n:'Phán Quyết',b:'anubis',cd:18,mul:13,exec:.25,k:'judge',d:'Con nào dưới 25% máu thì chết luôn'},
 {n:'Hơi Thở Lửa',b:'rong',cd:19,mul:4,ticks:5,k:'fire',d:'Phun lửa 5 đợt liên tiếp'},
 {n:'Kiếm Đế Vương',b:'vua',cd:22,mul:24,k:'king',d:'Một nhát chém ngang cả chiến trường'},
 {n:'Bão Tuyết',b:'yeti',cd:20,mul:6,ticks:4,stun:1,k:'snow',d:'4 đợt băng, đợt nào cũng làm khựng'},
 {n:'Giày Xéo',b:'mamut',cd:22,mul:26,push:40,stun:1,k:'stomp',d:'Cả đàn voi chạy qua sân'},
 {n:'Cánh Ánh Sáng',b:'daithiensu',cd:24,mul:14,heal:.35,ward:4,k:'wings',d:'Hồi 35% máu, 4 giây không mất máu'},
 {n:'Mặt Trời Nổ',b:'mattroi',cd:34,mul:60,stun:1.5,k:'sun',d:'Nổ tung mọi thứ trên màn hình'},
 {n:'Vòi Bạch Tuộc',b:'bachtuoc',cd:24,mul:48,stun:1.5,pull:1,k:'tent',d:'Quấn cả đàn kéo lại sát người'},
 {n:'Sóng Thần',b:'vuabien',cd:27,mul:75,push:60,stun:1,k:'tide',d:'Cuốn phăng mọi thứ ra xa'},
 {n:'Ba Hàm Lửa',b:'chobadau',cd:25,mul:38,ticks:3,k:'triple',d:'Ba cái đầu cùng khạc lửa 3 đợt'},
 {n:'Lưỡi Hái Tử Thần',b:'quyvuong',cd:36,mul:190,exec:.35,k:'reap',d:'Con nào dưới 35% máu thì chết luôn'},
 {n:'Lưỡi Dính',b:'echtinh',cd:22,mul:150,stun:1.2,pull:1,heal:.15,k:'lick',d:'Liếm cả đàn kéo lại, hồi 15% máu'},
 {n:'Mưa Nọc Độc',b:'mangxa',cd:26,mul:62,ticks:5,k:'venom',d:'5 đợt nọc rơi khắp sân'},
 {n:'Mũi Khoan',b:'comay',cd:24,mul:620,near:3,k:'drill',d:'Khoan thủng 3 con gần nhất'},
 {n:'Cối Xay Răng Cưa',b:'hoangdemay',cd:28,mul:150,ticks:4,push:14,k:'cogs',d:'Bánh răng lăn qua 4 lượt'},
 {n:'Tẩy Não',b:'mengoai',cd:30,mul:330,stun:4,k:'mind',d:'Tất cả đứng hình 4 giây'},
 {n:'Hố Đen Mini',b:'hoden',cd:32,mul:180,ticks:5,pull:1,k:'hole',d:'Hút cả đàn vào, nghiền 5 đợt'},
 {n:'Spam',b:'manxanh',cd:26,mul:520,stun:1.5,ward:3,k:'pops',d:'Cửa sổ che kín sân, 3 giây không mất máu'},
 {n:'Xóa Vĩnh Viễn',b:'nguoiviet',cd:42,mul:2200,exec:.45,k:'erase',d:'Con nào dưới 45% máu thì biến mất'}];
const SLOT_AT=[0,2,4,7];   // bosses beaten before each skill slot opens
const UPS={
 atk:{n:'Sức đánh',c:8,g:1.12,v:l=>5*1.055**l*(1+.12*l)},
 hp:{n:'Máu',c:8,g:1.12,v:l=>60*1.055**l*(1+.1*l)},
 reg:{n:'Hồi máu',c:14,g:1.135,v:l=>.8*1.055**l*(1+.15*l)},
 spd:{n:'Tốc đánh',c:60,g:1.32,max:50,v:l=>1+.02*l},
 crit:{n:'Chí mạng',c:70,g:1.3,max:60,v:l=>3+l},
 cdmg:{n:'Sát thương chí mạng',c:90,g:1.24,v:l=>200+8*l},
 gold:{n:'Thêm vàng',c:60,g:1.34,max:60,v:l=>5*l}};
const GEAR=[{k:'w',n:'Vũ khí',b:'atk',t:'sức đánh',f:1},{k:'a',n:'Giáp',b:'hp',t:'máu',f:1},{k:'h',n:'Mũ',b:'hp',t:'máu',f:.7},{k:'b',n:'Giày',b:'gold',t:'vàng',f:.45},{k:'r',n:'Nhẫn',b:'cdmg',t:'sát thương chí mạng',f:.6},{k:'n',n:'Dây chuyền',b:'exp',t:'kinh nghiệm',f:.35}];
const RARE=['Thường','Tốt','Hiếm','Sử thi','Huyền thoại','Thần thoại','Ma thần'],RVAL=[10,26,62,145,330,740,1700];
const SOULS=[
 {k:'atk',n:'Hồn Chiến Binh',t:'sức đánh',u:'%',v:12,c:6,g:1.17},{k:'hp',n:'Hồn Trâu Bò',t:'máu',u:'%',v:12,c:6,g:1.17},
 {k:'boss',n:'Hồn Săn Trùm',t:'sát thương lên boss',u:'%',v:10,c:12,g:1.22},{k:'skill',n:'Hồn Phù Thủy',t:'sát thương chiêu',u:'%',v:12,c:12,g:1.2},
 {k:'cdmg',n:'Hồn Sát Thủ',t:'sát thương chí mạng',u:'%',v:15,c:14,g:1.21},{k:'gold',n:'Hồn Tham Lam',t:'vàng',u:'%',v:10,c:10,g:1.2},
 {k:'exp',n:'Hồn Học Trò',t:'kinh nghiệm',u:'%',v:8,c:10,g:1.22},{k:'rage',n:'Hồn Nổi Loạn',t:'tốc độ đầy nộ',u:'%',v:6,c:16,g:1.35,max:25},
 {k:'guard',n:'Hồn Phản Xạ',t:'cơ hội tự đỡ đòn boss',u:'%',v:3,c:25,g:1.45,max:20},{k:'away',n:'Hồn Chăm Chỉ',t:'vàng lúc vắng mặt',u:'%',v:10,c:16,g:1.3,max:30}];
const CORES=[{k:'atk',n:'Ấn Hủy Diệt',t:'sức đánh',u:'%',v:25},{k:'hp',n:'Ấn Bất Tử',t:'máu',u:'%',v:25},{k:'gold',n:'Ấn Hoàng Kim',t:'vàng',u:'%',v:20},{k:'exp',n:'Ấn Trí Tuệ',t:'kinh nghiệm',u:'%',v:15},{k:'start',n:'Ấn Thời Gian',t:'ải bắt đầu sau chuyển sinh',u:'',v:2,max:20}];
const COSTUMES=[
 {n:'Nông dân giả',c:150,b:'gold',v:15,t:'vàng'},{n:'Đội lốt gà',c:300,b:'exp',v:15,t:'kinh nghiệm'},{n:'Cướp biển',c:500,b:'gold',v:30,t:'vàng'},{n:'Phù thủy nhí',c:700,b:'skill',v:30,t:'sát thương chiêu'},
 {n:'Ninja',c:900,b:'cdmg',v:40,t:'sát thương chí mạng'},{n:'Ông già Noel',c:1200,b:'hp',v:40,t:'máu'},{n:'Bộ xương',c:1500,b:'boss',v:40,t:'sát thương lên boss'},{n:'Hoàng tử quỷ',c:2500,b:'atk',v:60,t:'sức đánh'},
 {n:'Ếch Con',c:3000,b:'gold',v:60,t:'vàng'},{n:'Đầu Bếp',m:25,b:'hp',v:50,t:'máu'},{n:'Thỏ Ngọc',c:4000,b:'exp',v:50,t:'kinh nghiệm'},{n:'Robot',m:45,b:'skill',v:60,t:'sát thương chiêu'},
 {n:'Phi Hành Gia',c:5500,b:'boss',v:60,t:'sát thương lên boss'},{n:'Võ Sĩ Đỏ',m:80,b:'cdmg',v:80,t:'sát thương chí mạng'},{n:'Kẻ Phá Mã',c:8000,b:'hp',v:90,t:'máu'},{n:'Thiên Thần Giả',m:140,b:'atk',v:100,t:'sức đánh'}];
const DUNGEONS=[
 {k:'gold',n:'Hầm Vàng',i:'i_gold',t:'vàng',r:3,w:['cuop8 heo3','cuop7 cho5','cuop10'],d:'Bọn cướp ôm vàng chạy, giết càng nhanh càng tốt'},
 {k:'stone',n:'Hầm Đá',i:'c_stone',t:'đá cường hóa',r:2,w:['nguoida6','nguoida5 nhenda4','nguoida9'],d:'Quái đá rất lì, rớt đá để nâng trang bị'},
 {k:'book',n:'Hầm Sách',i:'c_book',t:'sách chiêu',r:4,w:['sachma6','sachma5 phapsu4','phapsu6 sachma4'],d:'Thư viện bị ám, rớt sách để nâng chiêu'},
 {k:'soul',n:'Hầm Hồn',i:'c_soul',t:'linh hồn',r:2,w:['boxuong7','doi6 boxuong4','boxuong10'],d:'Nghĩa địa dưới lòng đất, đầy linh hồn'},
 {k:'rune',n:'Hầm Nguyên Tố',i:'e_fire',t:'ngọc nguyên tố',r:5,w:['yeubang6','yeubang4 mat3','mat6 yeubang4'],d:'Lò luyện của các vị thần, rớt ngọc để khảm'},
 {k:'egg',n:'Tổ Tinh Linh',i:'c_egg',t:'trứng tinh linh',r:1,w:['ong6 nam3','ong5 slime5','ong8 nam4'],d:'Ong canh tổ, lấy trứng rồi chạy'},
 {k:'dice',n:'Sòng Quỷ',i:'c_dice',t:'xúc xắc',r:8,w:['quylun7','quylun6 daulau3','quylun9 daulau2'],d:'Lũ quỷ lùn ăn gian'}];
const QUESTS=[
 {t:'Nâng Sức đánh lên 5',p:s=>s.up.atk,m:5,g:60,go:'up'},{t:'Qua ải 1-2',p:s=>s.top,m:2,g:80},{t:'Hạ Vua Gà ở ải 1-3',p:s=>s.top,m:3,g:150,gem:30},
 {t:'Dùng Giậm Đất 2 lần',p:s=>s.n.sk,m:2,g:200,gem:20},{t:'Chia 5 điểm Tiềm năng',p:s=>sum({a:0,...s.pt}),m:5,g:300,gem:20,go:'pt',nu:2},{t:'Học 3 ký ức',p:s=>sum({a:0,...s.tree}),m:3,g:500,gem:20,go:'tree',nu:2},{t:'Lên Lv.10 rồi thử thách dạng mới',p:s=>s.form,m:1,g:300,gem:50,go:'evo'},{t:'Nâng Máu lên 15',p:s=>s.up.hp,m:15,g:500,go:'up'},
 {t:'Đỡ đòn boss 3 lần',p:s=>s.n.guard,m:3,g:500,gem:30},{t:'Nâng 3 lần trong Linh hồn',p:s=>sum(s.soul),m:3,g:600,gem:30,go:'soul'},{t:'Hạ Bò Điên ở ải 1-6',p:s=>s.top,m:6,g:1500,gem:40},
 {t:'Thu nhận 1 đệ tử',p:s=>recruits(s),m:1,g:2000,gem:40,go:'pet'},{t:'Hóa quỷ 1 lần',p:s=>s.n.rage,m:1,g:2000,gem:30},{t:'Mở 1 lượt rương',p:s=>s.n.pull,m:1,g:2500,gem:50,go:'chest'},
 {t:'Hạ Hiệp Sĩ ở ải 1-10',p:s=>s.top,m:10,g:8000,gem:80},{t:'Qua 1 tầng hầm ngục',p:s=>s.n.dun,m:1,g:9000,gem:50,go:'dun'},{t:'Cường hóa trang bị 5 lần',p:s=>s.n.enh,m:5,g:12000,gem:50,go:'gear'},
 {t:'Khảm 1 viên ngọc vào đồ',p:s=>Object.keys(s.sock).length,m:1,g:15000,gem:50,go:'rune'},{t:'Ấp 1 tinh linh',p:s=>Object.keys(s.sp).length,m:1,g:18000,gem:50,go:'spirit',nu:2},{t:'Lên tầng 3 Tháp Vô Tận',p:s=>s.tower,m:3,g:25000,gem:60,go:'tower'},{t:'Nâng chiêu 3 lần',p:s=>s.n.sup,m:3,g:20000,gem:50,go:'skill'},{t:'Hạ Gấu Chúa ở ải 2-5',p:s=>s.top,m:15,g:60000,gem:80},{t:'Ghép đồ 3 lần',p:s=>s.n.merge,m:3,g:8e4,gem:60,go:'gear'},
 {t:'Đổ dòng phụ cho 1 món đồ',p:s=>Object.keys(s.opt).length,m:1,g:9e4,gem:50,go:'opt',nu:2},{t:'Mặc 1 trang phục',p:s=>s.cos.length,m:1,g:1e5,gem:60,go:'cos'},{t:'Hạ Thần Cây ở ải 2-10',p:s=>s.top,m:20,g:5e5,gem:100},{t:'Cho 1 tướng ra trận',p:s=>s.genOn.length,m:1,g:6e5,gem:60,go:'gen',nu:4},{t:'Hạ 1 kẻ bị truy nã',p:s=>s.n.hunt,m:1,g:2e6,gem:60,go:'hunt',nu:5},{t:'Hạ Nữ Hoàng Nhện ở ải 3-5',p:s=>s.top,m:25,g:5e6,gem:100},{t:'Qua 5 phòng Mê Cung',p:s=>s.mzBest,m:5,g:8e6,gem:80,go:'maze',nu:4},
 {t:'Hạ Khổng Lồ Pha Lê ở ải 3-10',p:s=>s.top,m:30,g:5e7,gem:120},{t:'Chuyển sinh lần đầu',p:s=>s.reb,m:1,g:1e4,gem:200,go:'reb'},{t:'Uống 3 bình thuốc quỷ',p:s=>s.brew,m:3,g:1e8,gem:100,go:'shop',nu:5},{t:'Hạ Thần Anubis ở ải 4-10',p:s=>s.top,m:40,g:1e9,gem:200},{t:'Xây Ngai Vàng cấp 2',p:s=>s.cas.throne||0,m:2,g:1.5e9,gem:100,go:'castle',nu:6},{t:'Đặt 3 ấn lên bàn',p:s=>s.grid.filter(a=>a).length,m:3,g:2e9,gem:80,go:'seal',nu:4},{t:'Qua 12 phòng Mê Cung',p:s=>s.mzBest,m:12,g:5e9,gem:120,go:'maze',nu:4},
 {t:'Hạ Vua Loài Người ở ải 5-10',p:s=>s.top,m:50,g:1e11,gem:250},{t:'Có tướng 3 sao',p:s=>Math.max(0,...Object.values(s.gen).map(genStar)),m:3,g:2e11,gem:150,go:'gen',nu:4},{t:'Qua 10 Ác Mộng',p:s=>sum({a:0,...s.nm}),m:10,g:5e12,gem:200,go:'castle',nu:6},{t:'Hạ Voi Ma Mút ở ải 6-10',p:s=>s.top,m:60,g:1e13,gem:300},{t:'Hạ 20 kẻ bị truy nã',p:s=>s.n.hunt,m:20,g:1e14,gem:250,go:'hunt',nu:5},{t:'Hạ Thần Mặt Trời ở ải 7-10',p:s=>s.top,m:70,g:1e15,gem:500},{t:'Qua 20 phòng Mê Cung',p:s=>s.mzBest,m:20,g:5e15,gem:250,go:'maze',nu:4},{t:'Hạ Vua Biển ở ải 8-10',p:s=>s.top,m:80,g:1e17,gem:500},{t:'Hạ Quỷ Vương Cũ ở ải 9-10',p:s=>s.top,m:90,g:1e19,gem:1000},{t:'Hạ Mãng Xà ở ải 10-10',p:s=>s.top,m:100,g:1e21,gem:800,nu:3},{t:'Hạ Hoàng Đế Máy ở ải 11-10',p:s=>s.top,m:110,g:1e23,gem:800,nu:3},{t:'Hạ Hố Đen ở ải 12-10',p:s=>s.top,m:120,g:1e25,gem:1000,nu:3},{t:'Hạ Người Viết Game ở ải 13-10',p:s=>s.top,m:130,g:1e27,gem:2000,nu:3}];
const QV=6;   // quests added later carry nu, so an old save keeps its place in the list
const DAILY=[{k:'kill',t:'Hạ 400 quái',m:400,gem:20},{k:'boss',t:'Hạ 8 trùm',m:8,gem:20},{k:'up',t:'Nâng chỉ số 30 lần',m:30,gem:15},{k:'guard',t:'Đỡ đòn 5 lần',m:5,gem:25},{k:'dun',t:'Đánh hầm ngục 3 lần',m:3,gem:25}];
const ACHIEVE=[
 {k:'kill',t:'Hạ quái',v:s=>s.n.kill,s:[100,1000,5000,20000,1e5,5e5]},{k:'boss',t:'Hạ trùm',v:s=>s.n.boss,s:[5,25,100,400,1500]},{k:'top',t:'Ải cao nhất',v:s=>s.top,s:[10,20,30,40,50,60,70,80,90,100,110,120,130,160,200]},
 {k:'lv',t:'Level',v:s=>s.lv,s:[10,50,100,150,200,300]},{k:'guard',t:'Đỡ đòn đúng lúc',v:s=>s.n.guard,s:[10,50,200,1000]},{k:'brk',t:'Phá thế gồng của boss',v:s=>s.n.brk,s:[5,25,100,400]},
 {k:'hunt',t:'Hạ kẻ bị truy nã',v:s=>s.n.hunt,s:[3,15,50,150,400]},{k:'night',t:'Qua Ác Mộng',v:s=>sum({a:0,...s.nm}),s:[3,10,25,50,90]},{k:'med',t:'Sao huy chương',v:s=>Object.values(s.med).reduce((a,m)=>a+medN(m),0),s:[5,15,30,50,81]},{k:'tower',t:'Tầng tháp',v:s=>s.tower,s:[5,15,30,50,80,120]},{k:'elite',t:'Hạ tinh anh',v:s=>s.n.elite,s:[10,100,500,2000]},{k:'pet',t:'Đệ tử thu nhận',v:s=>recruits(s),s:[3,10,20,37,47,57,67]},{k:'pull',t:'Mở rương',v:s=>s.n.pull,s:[5,25,100,400]},{k:'reb',t:'Chuyển sinh',v:s=>s.reb,s:[1,3,5,10,20]},{k:'play',t:'Giờ chơi',v:s=>Math.floor(s.play/3600),s:[1,5,20,60]}];
const LOGIN=[30,40,50,60,80,100,200];
// elements: a gem in each gear slot; the one in the weapon decides what the hero's blows are made of
const ELEM=[{k:'fire',n:'Lửa',c:'#ff7a2a',beat:'poison',b:'atk',t:'sức đánh'},{k:'ice',n:'Băng',c:'#7fd8ff',beat:'fire',b:'hp',t:'máu'},{k:'poison',n:'Độc',c:'#a4f05a',beat:'bolt',b:'boss',t:'sát thương lên boss'},
 {k:'bolt',n:'Sét',c:'#ffe45a',beat:'ice',b:'cdmg',t:'sát thương chí mạng'},{k:'light',n:'Sáng',c:'#fff3b0',beat:'dark',b:'exp',t:'kinh nghiệm'},{k:'dark',n:'Tối',c:'#b98aff',beat:'light',b:'skill',t:'sát thương chiêu'}];
const LINKS=[{a:'fire',b:'ice',n:'Bốc Hơi',s:'skill',v:20,t:'sát thương chiêu'},{a:'bolt',b:'ice',n:'Siêu Dẫn',s:'cdmg',v:30,t:'sát thương chí mạng'},{a:'fire',b:'poison',n:'Nổ Độc',s:'atk',v:18,t:'sức đánh'},{a:'bolt',b:'poison',n:'Tê Liệt',s:'boss',v:25,t:'sát thương lên boss'},{a:'light',b:'dark',n:'Hỗn Mang',s:'all',v:25,t:'sức đánh và máu'}];
const SETS=[[3,15],[5,35],[6,60]],RUNEMAX=12,runeVal=l=>Math.round(8*1.5**(l-1)),COUNTER=1.4,COUNTERED=.85;
const elem=k=>ELEM.find(e=>e.k===k),foeOf=k=>ELEM.find(e=>e.beat===k);
// relics change how a fight goes, they are not just bigger numbers
const RELICS=[
 {n:'Đồng Hồ Cát',d:l=>`Thêm ${4*l} giây đánh boss`},{n:'Nanh Hút Máu',d:l=>`Mỗi nhát trúng hồi ${(.3*l).toFixed(1)}% máu`},{n:'Trứng Vàng',d:l=>`${3*l}% quái rớt gấp 5 vàng`},{n:'Lông Phượng Hoàng',d:l=>`Mỗi ải sống lại 1 lần với ${20*l}% máu`},
 {n:'Chuông Gọi Bầy',d:l=>`Đệ tử đánh đau hơn ${40*l}%`},{n:'Giày Gió',d:l=>`Chạy nhanh hơn ${12*l}%`},{n:'Mắt Diều Hâu',d:l=>`Khung đỡ đòn dài thêm ${(.05*l).toFixed(2)} giây`},{n:'Ấn Cuồng Nộ',d:l=>`Vào ải có sẵn ${8*l}% nộ`},
 {n:'Móng Vuốt Cổ',d:l=>`Chém trúng đủ đòn thêm ${l} con`},{n:'Sách Cấm',d:l=>`Chiêu hồi nhanh hơn ${4*l}%`},{n:'Vương Miện Gãy',d:l=>`Đỡ đòn và chạm điểm yếu đau hơn ${25*l}%`},{n:'Tim Rồng',d:l=>`Hóa quỷ lâu thêm ${l} giây`}];
const RELMAX=5,relCost=l=>[12,20,40,80,150][l];
// ---- points from levels: one a level, spent by hand, the limit grows with the form
const PTS=[{k:'str',n:'Sức',i:'i_atk',b:'atk',v:2,t:'sức đánh'},{k:'vit',n:'Bền',i:'i_hp',b:'hp',v:2,t:'máu'},{k:'hit',n:'Hiểm',i:'cdmg',b:'cdmg',v:2,t:'sát thương chí mạng'},{k:'wis',n:'Trí',i:'s2',b:'skill',v:2,t:'sát thương chiêu'},{k:'luck',n:'Lộc',i:'i_gold',b:'gold',v:2,t:'vàng'}],ptCap=f=>15+12*f;
// ---- the memory tree: three branches, every node needs enough points already in its branch
const TREE=[{k:'f',n:'Cuồng Nộ',c:'r5',l:[
  {k:'f1',n:'Lửa Giận',m:15,at:0,v:6,d:v=>`+${v}% sức đánh`},{k:'f2',n:'Điểm Chết',m:10,at:5,v:10,d:v=>`+${v}% sát thương chí mạng`},{k:'f3',n:'Song Kiếm',m:5,at:12,v:5,d:v=>`${v}% đánh thêm một nhát`},{k:'f4',n:'Ma Lực',m:10,at:17,v:8,d:v=>`+${v}% sát thương chiêu`},{k:'f5',n:'Chém Lan',m:3,at:26,v:1,d:v=>`Trúng đủ đòn thêm ${v} con`},{k:'f6',n:'Kết Liễu',m:5,at:32,v:15,d:v=>`+${v}% lên boss dưới 30% máu`},{k:'f7',n:'CUỒNG SÁT',m:1,at:42,v:1,d:()=>'+50% sức đánh, -25% máu'}]},
 {k:'l',n:'Bất Tử',c:'r1',l:[
  {k:'l1',n:'Da Dày',m:15,at:0,v:6,d:v=>`+${v}% máu`},{k:'l2',n:'Tái Sinh',m:10,at:5,v:15,d:v=>`+${v}% hồi máu`},{k:'l3',n:'Hút Máu',m:5,at:12,v:2,d:v=>`Mỗi nhát hồi ${v/10}% máu`},{k:'l4',n:'Mắt Thần',m:5,at:17,v:4,d:v=>`Khung đỡ dài thêm ${v/100} giây`},{k:'l5',n:'Gan Lì',m:5,at:24,v:7,d:v=>`Trượt trò của boss đỡ đau ${v}%`},{k:'l6',n:'Gai Ngược',m:5,at:30,v:40,d:v=>`Bị đánh thì phản ${v}% sức đánh`},{k:'l7',n:'LIỀU MẠNG',m:1,at:38,v:1,d:()=>'Càng ít máu đánh càng đau, tới +80%'}]},
 {k:'g',n:'Tham Lam',c:'r4',l:[
  {k:'g1',n:'Túi Thủng',m:15,at:0,v:8,d:v=>`+${v}% vàng`},{k:'g2',n:'Học Lỏm',m:10,at:5,v:6,d:v=>`+${v}% kinh nghiệm`},{k:'g3',n:'Mũi Thính',m:5,at:12,v:20,d:v=>`Rớt đồ nhiều hơn ${v}%`},{k:'g4',n:'Ngủ Khôn',m:5,at:17,v:20,d:v=>`+${v}% vàng lúc vắng`},{k:'g5',n:'Gọi Tinh Anh',m:5,at:22,v:12,d:v=>`${v}% có thêm một tinh anh`},{k:'g6',n:'Đổ Xí Ngầu',m:5,at:30,v:10,d:v=>`${v}% rớt gấp đôi xúc xắc, trứng`},{k:'g7',n:'GIỜ VÀNG',m:1,at:38,v:1,d:()=>'Mỗi phút có 12 giây vàng gấp 3'}]}];
const NODE=Object.fromEntries(TREE.flatMap(b=>b.l.map(n=>[n.k,{...n,br:b}])));
// ---- spirits: hatched from eggs, copies raise the stars, three fly along. Each one bends a rule
const SPIRITS=[{k:'burn',n:'Đốm Lửa',e:'fire',d:z=>`10 giây một lần đốt ${3+z}% máu đang còn`},{k:'mob',n:'Bọ Than',e:'fire',d:z=>`Chiêu đau hơn ${15*z}% với quái thường`},{k:'freeze',n:'Giọt Sương',e:'ice',d:z=>`Boss đứng hình ${(1.5+.6*z).toFixed(1)} giây đầu trận`},{k:'hp',n:'Bông Tuyết',e:'ice',d:z=>`+${10*z}% máu`},
 {k:'exec',n:'Tia Chớp',e:'bolt',d:z=>`Quái dưới ${6+2*z}% máu chết luôn`},{k:'cd',n:'Mắt Bão',e:'bolt',d:z=>`Chiêu hồi nhanh hơn ${3*z}%`},{k:'venom',n:'Bào Tử',e:'poison',d:z=>`Nhát đánh gây độc ${8*z}% sức đánh mỗi giây`},{k:'first',n:'Lá Ma',e:'poison',d:z=>`Nhát đầu lấy luôn ${5+2*z}% máu quái`},
 {k:'gold2',n:'Đom Đóm',e:'light',d:z=>`${7*z}% nhặt gấp đôi vàng`},{k:'exp2',n:'Hào Quang',e:'light',d:z=>`${7*z}% nhận gấp đôi kinh nghiệm`},{k:'last',n:'Bóng Đêm',e:'dark',d:z=>`12 giây cuối trận boss đau hơn ${15*z}%`},{k:'fresh',n:'Mắt Quỷ',e:'dark',d:z=>`Đau hơn ${8*z}% khi địch còn trên 70% máu`}];
const SP_AT=[1,3,8,20,50,120,300],SP_W=[5,4,3,4,3,2,3,3,4,4,2,2],spStar=n=>SP_AT.filter(x=>n>=x).length;
// ---- lines rolled on gear with dice; rarer gear holds more of them
const OPT_P=[30,27,22,14,5.5,1.5],OPTS=[{k:'atk',t:'sức đánh',v:[3,5,8,12,18,28]},{k:'hp',t:'máu',v:[3,5,8,12,18,28]},{k:'cdmg',t:'chí mạng',v:[5,8,12,18,28,42]},{k:'boss',t:'lên boss',v:[4,7,11,16,24,36]},{k:'skill',t:'chiêu',v:[4,7,11,16,24,36]},{k:'gold',t:'vàng',v:[4,7,11,16,24,36]},{k:'exp',t:'kinh nghiệm',v:[2,3,5,8,12,18]}],optLines=r=>r<0?0:r<2?1:r<3?2:r<5?3:4;
// ---- a skill changes at these levels
const AWAKE=[[10,'hồi nhanh hơn 15%'],[25,'mạnh gấp 1,6 lần'],[50,'tung hai lần']],awOf=l=>AWAKE.filter(a=>(l||0)>=a[0]).length;
// ---- generals: bosses that fell join in. Each has an element and a job, shards raise the stars
const ROLE={all:{n:'Quét',cd:9,i:'s0',d:z=>`Đánh cả đàn ${Math.round(GENP(z)*300)}% sức đánh`},one:{n:'Đấm',cd:7,i:'i_atk',d:z=>`Đấm một con ${Math.round(GENP(z)*800)}% sức đánh`},heal:{n:'Hồi',cd:13,i:'i_reg',d:z=>`Hồi ${6+2*z}% máu`},stun:{n:'Choáng',cd:15,i:'star',d:z=>`Làm choáng cả đàn ${(1.2+.25*z).toFixed(1)} giây`},ward:{n:'Khiên',cd:20,i:'g_a3',d:z=>`${(1+.3*z).toFixed(1)} giây không mất máu`},rage:{n:'Nộ',cd:12,i:'i_rage',d:z=>`Thêm ${6+3*z} nộ`},buff:{n:'Hô',cd:16,i:'rl2',d:z=>`6 giây tăng ${15+5*z}% sức đánh`},gold:{n:'Tham',cd:18,i:'i_gold',d:z=>`Lắc ra vàng bằng ${4+3*z} con quái`}};
const GENP=z=>.5+.3*z;
const GEN={vuaga:['fire','all'],bo:['fire','one'],hiepsi:['fire','ward'],gau:['poison','one'],cay:['poison','heal'],nhenchua:['dark','stun'],rong:['fire','all'],phale:['light','ward'],yeti:['ice','stun'],mamut:['ice','one'],saucat:['bolt','all'],anubis:['dark','buff'],vua:['light','gold'],daithiensu:['light','heal'],mattroi:['light','all'],bachtuoc:['ice','stun'],vuabien:['ice','buff'],chobadau:['fire','one'],quyvuong:['dark','rage'],echtinh:['poison','heal'],mangxa:['poison','all'],comay:['bolt','one'],hoangdemay:['bolt','buff'],mengoai:['light','stun'],hoden:['dark','all'],manxanh:['bolt','ward'],nguoiviet:['dark','rage']};
const GEN_AT=[10,30,80,200,500,1200],genStar=n=>GEN_AT.filter(x=>(n||0)>=x).length;
// ---- the maze: a fresh run each time, a blessing after every room, blood does not come back
const MZ0={atk:1,hp:1,cdmg:1,crit:0,spd:1,cd:1,leech:0,boss:1,cleave:0,ward:0,foe:1,pay:1,eat:0};
const BLESS=[{k:'atk',n:'Móng Nhọn',i:'i_atk',d:'+30% sức đánh',f:b=>b.atk*=1.3},{k:'hp',n:'Da Trâu',i:'i_hp',d:'+30% máu',f:b=>b.hp*=1.3},{k:'heal',n:'Bánh Mì',i:'i_reg',d:'Hồi ngay 45% máu',heal:.45},{k:'cdmg',n:'Hiểm Độc',i:'cdmg',d:'+12% tỉ lệ chí mạng, +40% chí mạng',f:b=>{b.crit+=.12;b.cdmg*=1.4}},{k:'spd',n:'Chân Gió',i:'i_spd',d:'+18% tốc đánh',f:b=>b.spd*=1.18},{k:'cd',n:'Lẩm Bẩm',i:'s2',d:'Chiêu hồi nhanh hơn 25%',f:b=>b.cd*=.75},{k:'leech',n:'Răng Nanh',i:'rl1',d:'Mỗi nhát hồi 1% máu',f:b=>b.leech+=.01},{k:'eat',n:'Háu Ăn',i:'c_soul',d:'Hạ một con hồi 2% máu',f:b=>b.eat+=.02},{k:'boss',n:'Thợ Săn Trùm',i:'s18',d:'+60% lên boss',f:b=>b.boss*=1.6},{k:'cleave',n:'Vung Rộng',i:'s3',d:'Trúng đủ đòn thêm 3 con',f:b=>b.cleave+=3},{k:'ward',n:'Kén Tơ',i:'g_a3',d:'Vào phòng 4 giây không mất máu',f:b=>b.ward+=4},
 {k:'blood',n:'Bán Máu',i:'rl3',bad:1,d:'+90% sức đánh, mất 30% máu tối đa',f:b=>{b.atk*=1.9;b.hp*=.7}},{k:'greed',n:'Lòng Tham',i:'chest',bad:1,d:'Thưởng nhiều hơn 60%, quái đánh đau hơn 35%',f:b=>{b.pay*=1.6;b.foe*=1.35}},{k:'glass',n:'Liều Ăn Nhiều',i:'rl2',bad:1,d:'Chí mạng đau gấp đôi, quái đánh đau hơn 30%',f:b=>{b.cdmg*=2;b.foe*=1.3}}];
const DOORS=[{k:'mob',n:'Phòng Thường',i:'ga',d:'Một bầy quái'},{k:'elite',n:'Phòng Tinh Anh',i:'rl4',d:'Khó hơn, thưởng gấp đôi'},{k:'rest',n:'Suối Nghỉ',i:'i_reg',d:'Ít quái, hồi 30% máu, không thưởng'}];
// ---- the seal board: 3 by 3. A different neighbour helps, a full line of one kind doubles
const SEALS=[{k:'atk',t:'sức đánh',v:5,c:'r5'},{k:'hp',t:'máu',v:5,c:'r1'},{k:'boss',t:'lên boss',v:4,c:'r4'},{k:'skill',t:'chiêu',v:4,c:'r2'},{k:'cdmg',t:'chí mạng',v:6,c:'r3'},{k:'gold',t:'vàng',v:6,c:'r4'}],SEALMAX=9,sealVal=(k,l)=>SEALS.find(q=>q.k===k).v*1.42**(l-1),CELL_AT=[34,34,34,36,40,45,50,58,66],NEAR=[[1,3],[0,2,4],[1,5],[0,4,6],[1,3,5,7],[2,4,8],[3,7],[4,6,8],[5,7]],ROWS=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
// wanted posters: three a day, a boss already beaten comes back with twists. They pay black coins for the night market
const TWIST=[{k:'hp',n:'Da Dày',d:'máu +60%'},{k:'atk',n:'Nanh Sắc',d:'đánh đau +40%'},{k:'fast',n:'Nhanh Tay',d:'ra đòn dồn dập'},{k:'time',n:'Gấp Rút',d:'chỉ có 35 giây'},{k:'dry',n:'Khô Máu',d:'không tự hồi máu'},{k:'slow',n:'Câm Lặng',d:'chiêu hồi chậm gấp đôi'}];
const HUNT=[{n:'Dễ',lv:-8,tw:1,m:3,c:'r1'},{n:'Khó',lv:-2,tw:2,m:7,c:'r4'},{n:'Tử thần',lv:4,tw:3,m:14,c:'r5'}];
const GOODS=[{k:'key',i:'c_key',t:'Chìa hầm',at:0,m:4,n:()=>3},{k:'stone',i:'c_stone',t:'Đá',at:0,m:3,n:t=>Math.round(40*1.035**t)},{k:'book',i:'c_book',t:'Sách chiêu',at:0,m:3,n:t=>Math.round(15*1.025**t)},{k:'gem',i:'c_gem',t:'Kim cương',at:0,m:5,n:()=>100},{k:'dust',i:'c_dust',t:'Bụi cổ vật',at:0,m:5,n:t=>15+Math.floor(t/3)},{k:'egg',i:'c_egg',t:'Trứng',at:0,m:5,n:()=>5},{k:'dice',i:'c_dice',t:'Xúc xắc',at:16,m:4,n:()=>15},{k:'rune',i:'e_fire',t:'Ngọc cấp 3',at:0,m:6,n:()=>1},{k:'gen',i:'c_gen',t:'Mảnh tướng',at:20,m:7,n:()=>8},{k:'seal',i:'n_atk',t:'Ấn cấp 3',at:34,m:7,n:()=>1}];
const brewCost=n=>5+2*n,BREWV=1;
// the demon castle: night stones from Nightmare fights build rooms, rooms work every hour (12 hours at most)
const ROOM=[{k:'throne',n:'Ngai Vàng',i:'c_throne',max:40,c:l=>3+2*l,v:2},{k:'gold',n:'Kho Vàng',i:'i_gold',max:20,c:l=>2+l},{k:'soul',n:'Nghĩa Địa',i:'c_soul',max:20,c:l=>2+l,h:(l,t)=>l*12*1.055**t},{k:'stone',n:'Lò Rèn',i:'c_stone',max:20,c:l=>2+l,h:(l,t)=>l*3*1.03**t},{k:'book',n:'Thư Viện',i:'c_book',max:20,c:l=>2+l,h:(l,t)=>l*1.2*1.02**t},{k:'dust',n:'Xưởng Cổ Vật',i:'c_dust',max:20,c:l=>3+l,h:l=>l*.8},{k:'gem',n:'Mỏ Kim Cương',i:'c_gem',max:20,c:l=>4+2*l,h:l=>l*1.5}],CASH=12;
// Nightmare: all the bosses of a region one after another on a single bar of health, harder every time
const nightLv=(r,t)=>38+3*r+5*t,nightPay=(r,t)=>3+Math.floor(r/2)+2*t;
// the streak: every good guard or beaten trick adds, a miss or a death takes 3 away. Never saved
const STK={max:10,atk:.05,def:.03,pay:.06,miss:3};
// three medals a boss, kept for good: beaten, no trick missed, under 30 seconds
const MEDAL=[{b:1,t:'Hạ được nó'},{b:2,t:'Không trượt trò nào'},{b:4,t:'Xong trong 30 giây'}],MEDV=2,medN=m=>(m&1)+(m>>1&1)+(m>>2&1);
// when each page of the menu opens (farthest stage reached)
const OPEN={soul:3,pt:4,tree:5,relic:10,rune:10,core:30,spirit:13,dun:8,tower:10,raid:12,reb:20,pet:2,chest:3,skill:3,gear:3,cos:3,book:2,store:6,gen:20,maze:24,seal:34,hunt:15,shop:15,castle:40};
const TOWER=['vuaga','bo','gau','hiepsi','saucat','nhenchua','cay','yeti','rong','phale','anubis','mamut','vua','daithiensu','mattroi','bachtuoc','vuabien','chobadau','quyvuong','echtinh','mangxa','comay','hoangdemay','mengoai','hoden','manxanh','nguoiviet'];
const PET_AT=[120,600,3000,12000,50000];   // kills of one kind for each star
const HERO_X=66,EDGE=292,LANES=[-20,-7,7,20],RST=10*REGIONS.length;
const CROWD={hp:1.45,ease:[.88,.94,.99],atk:.13,rw:.16,soft:.965};
const BAL={hp0:24,hpG:[2.9,2.25,1.89,2.1,1.97],atk0:4.2,atkG:[2.2,1.9,1.65,1.76,1.69],gold0:4.4,goldG:1.47,exp0:6,expG:1.33,need0:22,needG:1.105,bossHp:16,chiefHp:7.5,bossAtk:3.1,bossTime:60,upHp:1.015,upAtk:1.02,rageTime:10};
const sum=a=>Object.values(a).reduce((x,y)=>x+y,0),stars=k=>PET_AT.filter(x=>k>=x).length,recruits=s=>Object.values(s.kills).filter(k=>k>=PET_AT[0]).length;

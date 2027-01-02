// Trum Cuoi: everything that is content or a number to tune. Rules are in core.js.
const EVO=[['Nhóc quỷ',1],['Lính lác',10],['Kẻ cướp',25],['Chiến binh',45],['Đấu sĩ',70],['Hiệp sĩ quỷ',95],['Kỵ sĩ xương',120],['Sát thủ đêm',145],['Băng quỷ',170],['Tướng quỷ',195],['Long quỷ',220],['Lôi quỷ',245],['Quỷ vương',270],['Ma Vương',315,1],['Ma Thần',365,5]];
const EVO_MUL=[1,2,4,8,16,32,64,128,256,512,1024,2048,4096,12288,49152];
// what every new form brings, all of them stay
const FORMP=['Mới sinh, chưa có gì','Chém trúng thêm 1 con','Cứ 3 nhát phóng 1 con dao xuyên hàng','Cứ 4 nhát tung một làn sóng chém cả đàn','Đánh nhanh hơn 15%','Khiên quỷ: 12 giây chặn 1 đòn','Quái chết có thể hóa bóng ma đâm bạn nó','Thêm 10% chí mạng','Nhát đánh có thể đóng băng quái','Đánh boss đau hơn 30%','8 giây phun lửa một lần','2 giây giật sét 3 con','Vào ải có sẵn nửa bình nộ','Sóng chém mạnh gấp đôi','12 giây gọi mặt trời đen một lần'];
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
 quygia:{n:'Nhóc Quỷ Giả',hp:2.8,atk:3.1,cd:1.2,reach:36,rw:3.6,leech:1,t:'Bản sao bị lỗi của chính mình'},
 raptor:{n:'Khủng Long Con',hp:1.8,atk:2.6,cd:.9,reach:34,rw:3.1,fast:1,t:'Đi cả bầy, cắn không kịp đếm'},
 tricera:{n:'Ba Sừng',hp:3.6,atk:2.4,cd:1.9,reach:38,rw:3.3,shield:1,t:'Đầu cứng, húc thẳng'},
 ptera:{n:'Chim Cổ',hp:1.9,atk:2.9,cd:1.5,reach:44,rw:3.2,fast:1,t:'Sà xuống mổ rồi bay lên'},
 tiensu:{n:'Người Tiền Sử',hp:2.7,atk:2.7,cd:1.5,reach:38,rw:3.3,t:'Chùy gỗ, nói chuyện bằng chùy'},
 trung:{n:'Trứng Chạy',hp:2.2,atk:2.3,cd:1.1,reach:28,rw:3,revive:1,t:'Chưa nở đã biết chạy'},
 gung:{n:'Bánh Gừng',hp:2.2,atk:2.7,cd:1.1,reach:30,rw:3.3,fast:1,t:'Chạy, chạy nhanh hết sức'},
 keomut:{n:'Kẹo Mút',hp:2.4,atk:2.9,cd:1.6,reach:40,rw:3.3,t:'Xoay đầu đập xuống'},
 gaudeo:{n:'Gấu Dẻo',hp:4,atk:2.4,cd:1.7,reach:30,rw:3.5,revive:1,t:'Dẻo lắm, đánh bẹp lại phồng'},
 kem:{n:'Kem Ốc Quế',hp:2,atk:3,cd:1.9,reach:104,rw:3.4,shot:'snowball',t:'Ném kem lạnh buốt'},
 linhkeo:{n:'Lính Kẹo',hp:3.4,atk:2.8,cd:1.5,reach:42,rw:3.6,shield:1,t:'Lính gác của Nữ Hoàng'}};
// moves: slam = one ring, combo = three quick rings, charge = a shield to break, weak = spots to tap, adds = calls helpers
const BOSSES={
 vuaga:{n:'Vua Gà',hp:1,atk:1,cd:3.2,reach:48,bw:20,mv:['slam','sig','weak'],adds:0,t:'Nhảy lên giậm, rung cả sân'},
 bo:{n:'Bò Điên',hp:1.1,atk:1.1,cd:3,reach:50,bw:20,mv:['slam','sig','charge'],adds:0,t:'Cào đất, gồng rồi húc'},
 hiepsi:{n:'Hiệp Sĩ Ánh Sáng',hp:1.05,atk:1.1,cd:2.9,reach:56,bw:20,mv:['slam','sig','combo'],adds:1,t:'Chém ba nhát liền tay'},
 gau:{n:'Gấu Chúa',hp:1.1,atk:1.25,cd:2.9,reach:58,bw:24,mv:['slam','sig','weak','combo'],adds:0,t:'Đứng dựng lên cào'},
 cay:{n:'Thần Cây',hp:1.5,atk:1.05,cd:3.1,reach:60,bw:24,mv:['sig','slam','charge'],adds:1,t:'Gồng rễ, phải phá kịp'},
 nhenchua:{n:'Nữ Hoàng Nhện',hp:1.15,atk:1.15,cd:2.7,reach:72,bw:36,mv:['slam','sig','weak','combo'],adds:1,t:'Ôm cả ổ trứng dưới bụng'},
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
 quyvuong:{n:'Quỷ Vương Cũ',hp:2.8,atk:1.75,cd:2.1,reach:60,bw:20,mv:['combo','sig','charge','sig','slam','sig'],adds:1,t:'Kẻ từng cười cây gậy cũ'},
 echtinh:{n:'Ếch Tinh',hp:2,atk:1.55,cd:2.8,reach:78,bw:36,mv:['slam','sig','weak','charge'],adds:1,t:'Nuốt trọn một con quỷ, không nhai'},
 mangxa:{n:'Mãng Xà Năm Đầu',hp:2.1,atk:1.6,cd:2.5,reach:82,bw:40,mv:['combo','sig','weak','slam'],adds:0,t:'Năm cái đầu, cái nào cũng đói'},
 comay:{n:'Cỗ Máy Hơi Nước',hp:2.5,atk:1.6,cd:2.8,reach:80,bw:38,mv:['charge','sig','slam','combo'],adds:0,t:'Chạy bằng than và tức giận'},
 hoangdemay:{n:'Hoàng Đế Máy',hp:2.2,atk:1.75,cd:2.3,reach:60,bw:20,mv:['combo','sig','slam','weak'],adds:1,t:'Tính trước được 100 nước đi'},
 mengoai:{n:'Mẹ Ngoài Hành Tinh',hp:2.3,atk:1.7,cd:2.6,reach:80,bw:38,mv:['slam','sig','weak','charge'],adds:1,t:'Đọc được ý nghĩ trong đầu'},
 hoden:{n:'Hố Đen',hp:2.7,atk:1.8,cd:2.6,reach:70,bw:34,mv:['sig','slam','charge','combo'],adds:0,t:'Nuốt cả ánh sáng, mời ăn thêm quỷ'},
 manxanh:{n:'Màn Hình Xanh',hp:2.5,atk:1.85,cd:2.5,reach:80,bw:40,mv:['slam','sig','combo','charge'],adds:1,t:'Đã xảy ra sự cố. Sự cố là m'},
 nguoiviet:{n:'Người Viết Game',hp:3,atk:2,cd:2.2,reach:60,bw:20,mv:['sig','combo','weak','sig','charge','slam'],adds:1,t:'Người đã viết ra chính nhóc quỷ'},
 trex:{n:'Bạo Chúa',hp:2.7,atk:1.9,cd:2.4,reach:84,bw:42,mv:['slam','sig','combo','weak'],adds:1,t:'Tay ngắn nhưng chân rất to'},
 nuilua:{n:'Chúa Núi Lửa',hp:3,atk:1.95,cd:2.6,reach:78,bw:38,mv:['charge','sig','slam','weak'],adds:0,t:'Giận là phun'},
 banhkem:{n:'Bánh Kem Khổng Lồ',hp:3.2,atk:1.95,cd:2.6,reach:78,bw:38,mv:['slam','sig','weak','charge'],adds:1,t:'Ngọt ngào và muốn ăn lại người ta'},
 nuhoang:{n:'Nữ Hoàng Kẹo',hp:3.3,atk:2.1,cd:2.1,reach:60,bw:20,mv:['sig','combo','charge','sig','slam','weak'],adds:1,t:'Cười rất tươi, đánh rất đau'},
 bong:{n:'Bóng của chính mình',hp:1.1,atk:1.1,cd:2.6,reach:54,bw:16,mv:['slam','sig','combo'],adds:0,t:'Hạ nó để lên dạng mới'}};
// a boss special: pain multiplies it, most = the largest share of full health one may take
const SIGT={pain:1.6,most:.9};
// the special blow of every boss, by name; a list means it takes turns
const SIGS={vuaga:'Ổ Trứng',bo:'Húc Xuyên Sân',hiepsi:'Ấn Ánh Sáng',gau:'Ôm Chặt',cay:'Quả Hồi Sinh',nhenchua:'Kén Tơ',phale:'Mạch Pha Lê',saucat:'Chui Xuống Cát',anubis:'Cân Linh Hồn',rong:'Biển Lửa',vua:'Rút Kiếm',yeti:'Mưa Băng',mamut:'Ba Lượt Giày Xéo',daithiensu:'Ảo Ảnh',mattroi:'Trí Nhớ Mặt Trời',bachtuoc:'Mực Đen',vuabien:'Sóng Dâng',chobadau:'Ba Hàm',quyvuong:['Chém Hay Chết','Phán Xét','Ba Cái Bóng','Lửa Địa Ngục','Nghi Lễ Cũ'],echtinh:'Nuốt Trọn',mangxa:'Năm Cái Đầu',comay:'Van Hơi Nước',hoangdemay:'Mật Mã',mengoai:'Thôi Miên',hoden:'Hút Vào Hư Không',manxanh:'Bão Quảng Cáo',nguoiviet:['Xóa File','Thả Bọ','Dòng Lệnh','Đang Tải','Treo Máy','Sao Chép, Dán','Chỉnh Số Liệu'],trex:'Giẫm Đạp',nuilua:'Mưa Đá Lửa',banhkem:'Cắt Bánh',nuhoang:['Múa Gậy Kẹo','Mưa Kẹo Khổng Lồ','Hộp Kẹo','Công Thức Bí Mật'],bong:'Đấu Tay Đôi'};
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
 {n:'Thế Giới Lỗi',s:'Ơ, chỗ này chưa vẽ xong mà',e:'dark',m:['boloi','contro','quangcao','thungrac','quygia'],b:{5:'manxanh',10:'nguoiviet'}},
 {n:'Đảo Khủng Long',s:'Xóa game xong rơi về 65 triệu năm trước',e:'poison',m:['raptor','tricera','ptera','tiensu','trung'],b:{5:'trex',10:'nuilua'}},
 {n:'Xứ Kẹo',s:'Chỗ này ngọt tới sún răng',e:'ice',m:['gung','keomut','gaudeo','kem','linhkeo'],b:{5:'banhkem',10:'nuhoang'}}];
// some stages have a rule of their own
const MODS=[{n:'Cuồng Phong',d:'Quái nhanh gấp rưỡi, vàng thêm 60%',sp:1.5,gold:1.6},{n:'Mưa Vàng',d:'Vàng gấp đôi, quái trâu hơn',gold:2,hp:1.25},{n:'Khổng Lồ',d:'Quái ít mà to, rớt đồ gấp 4',hp:2,atk:1.5,cnt:.55,sc:1.35,gold:1.9,drop:4},{n:'Bầy Đàn',d:'Quái đông gấp rưỡi nhưng yếu hơn',cnt:1.5,hp:.7},{n:'Hồn Ám',d:'Linh hồn gấp đôi, quái đánh đau hơn',soul:2,atk:1.35},{n:'Trăng Máu',d:'Chí mạng đau gấp rưỡi cho cả hai bên',cd:1.5,atk:1.4,gold:1.3}];
const modOf=n=>n>10&&[2,4,7,9].includes((n-1)%10+1)?MODS[(n*7+Math.floor(n/10)*3)%MODS.length]:null;
// the boss of the day: sixty seconds, the harder the blows the better the prize
const RAID=['gau','nhenchua','rong','yeti','bachtuoc','mamut','chobadau','phale','mattroi','echtinh','comay','mengoai','manxanh','trex','nuilua','banhkem'],RAIDT=[.1,.25,.5,1,2,4,8,16,32,64];
// the farm is written by hand, the other regions are mixed from their own foes
const FARM=['ga','ga','ga ga heo','ga cho','ga heo cho','ga heo bu','nong cho ga','nong heo cung','nong cho cung gac','gac cung nong gac'].map(x=>x.split(' '));
// how many foes pour in on a stage, and how many may stand on the field together
const COUNT=n=>n<=10?[16,24,28,34,38,42,46,50,56,62][n-1]:Math.round(Math.min(130,60+n*.45)),CAP=26;
// stolen from bosses, in the order they are met
// every skill either SETS a mark on the foes (m) or SETS IT OFF (z); the right pair makes a combo. Some only help the hero
const COMBO={smash:{m:'ice',n:'Vỡ Băng',x:2.6,d:'Đập quái đang đóng băng: đau gấp 2,6'},fire:{m:'poison',n:'Nổ Độc',x:2.4,d:'Đốt quái trúng độc: đau gấp 2,4, lan cả đàn'},bolt:{m:'wet',n:'Dẫn Điện',x:2.3,d:'Giật quái đang ướt: đau gấp 2,3 và choáng'},bite:{m:'bleed',n:'Hút Cạn',x:2.2,d:'Cắn quái đang chảy máu: đau gấp 2,2, hồi 12% máu'},slash:{m:'bind',n:'Xử Trảm',x:2.7,d:'Chém quái đang bị trói: đau gấp 2,7'},light:{m:'curse',n:'Thanh Tẩy',x:2.3,d:'Chiếu sáng quái bị nguyền: đau gấp 2,3, hồi chiêu nhanh'}};
const MARK={ice:'Đóng băng',poison:'Trúng độc',wet:'Ướt',bleed:'Chảy máu',bind:'Bị trói',curse:'Bị nguyền'},ZED={smash:'Đập',fire:'Lửa',bolt:'Sét',bite:'Cắn',slash:'Chém',light:'Thánh'},zOf=m=>Object.keys(COMBO).find(z=>COMBO[z].m===m);
// b = stolen from that boss, at = learned on reaching that stage. Damage is worked out below from waiting time and reach, so none is ever useless
// how long a skill takes before its blow lands, in seconds (the 3D pictures fill this in)
const SKHIT={};
const SKILLS=[
 {n:'Giậm Đất',b:'vuaga',cd:8,z:'smash',stun:1,k:'wave',d:'Đánh cả đàn, choáng 1 giây'},
 {n:'Cú Húc',b:'bo',cd:10,z:'smash',stun:.5,push:30,k:'dash',d:'Lao tới, hất văng cả đàn'},
 {n:'Kiếm Ánh Sáng',b:'hiepsi',cd:13,z:'light',k:'beam',d:'Cột sáng chém trúng tất cả'},
 {n:'Vuốt Gấu',b:'gau',cd:8,near:6,m:'bleed',k:'claw',d:'Cào 6 con gần nhất chảy máu'},
 {n:'Rễ Đâm',b:'cay',cd:12,stun:2,m:'bind',k:'root',d:'Rễ trói cả đàn 2 giây'},
 {n:'Tơ Trói',b:'nhenchua',cd:14,stun:3.2,m:'bind',k:'web',d:'Trói chặt cả đàn 3 giây'},
 {n:'Gai Pha Lê',b:'phale',cd:12,z:'slash',k:'crystal',d:'Pha lê đâm lên thành hàng'},
 {n:'Nuốt Chửng',b:'saucat',cd:14,near:1,heal:.15,z:'bite',k:'bite',d:'Đớp 1 con, hồi 15% máu'},
 {n:'Phán Quyết',b:'anubis',cd:16,exec:.2,z:'light',k:'judge',d:'Con nào dưới 20% máu chết luôn'},
 {n:'Hơi Thở Lửa',b:'rong',cd:17,ticks:5,z:'fire',k:'fire',d:'Phun lửa 5 đợt'},
 {n:'Kiếm Đế Vương',b:'vua',cd:18,z:'slash',k:'king',d:'Một nhát ngang cả chiến trường'},
 {n:'Bão Tuyết',b:'yeti',cd:17,ticks:4,stun:.8,m:'ice',k:'snow',d:'4 đợt băng, đợt nào cũng khựng'},
 {n:'Giày Xéo',b:'mamut',cd:18,push:40,stun:1,z:'smash',k:'stomp',d:'Đàn voi chạy qua sân'},
 {n:'Cánh Ánh Sáng',b:'daithiensu',cd:22,heal:.35,ward:3,z:'light',k:'wings',d:'Hồi 35% máu, 3 giây bất tử'},
 {n:'Mặt Trời Nổ',b:'mattroi',cd:26,stun:1.2,z:'fire',k:'sun',d:'Nổ tung cả màn hình'},
 {n:'Vòi Bạch Tuộc',b:'bachtuoc',cd:16,stun:1.2,pull:1,m:'wet',k:'tent',d:'Quấn cả đàn kéo lại gần'},
 {n:'Sóng Thần',b:'vuabien',cd:19,push:50,stun:.8,m:'wet',k:'tide',d:'Cuốn ướt cả đàn, đẩy ra xa'},
 {n:'Ba Hàm Lửa',b:'chobadau',cd:19,ticks:3,z:'fire',k:'triple',d:'Ba cái đầu khạc lửa 3 đợt'},
 {n:'Lưỡi Hái Tử Thần',b:'quyvuong',cd:24,exec:.3,z:'slash',k:'reap',d:'Con nào dưới 30% máu chết luôn'},
 {n:'Lưỡi Dính',b:'echtinh',cd:15,stun:1,pull:1,heal:.1,m:'poison',k:'lick',d:'Liếm cả đàn lại, hồi 10% máu'},
 {n:'Mưa Nọc Độc',b:'mangxa',cd:17,ticks:5,m:'poison',k:'venom',d:'5 đợt nọc rơi khắp sân'},
 {n:'Mũi Khoan',b:'comay',cd:14,near:3,m:'bleed',k:'drill',d:'Khoan thủng 3 con gần nhất'},
 {n:'Cối Xay Răng Cưa',b:'hoangdemay',cd:18,ticks:4,push:10,m:'bleed',k:'cogs',d:'Răng cưa lăn qua 4 lượt'},
 {n:'Tẩy Não',b:'mengoai',cd:20,stun:3.5,m:'curse',k:'mind',d:'Cả đàn đứng hình 3,5 giây'},
 {n:'Hố Đen Mini',b:'hoden',cd:20,ticks:5,pull:1,m:'curse',k:'hole',d:'Hút cả đàn vào, nghiền 5 đợt'},
 {n:'Spam',b:'manxanh',cd:19,stun:1,ward:2,z:'bolt',k:'pops',d:'Cửa sổ nổ kín sân, 2 giây bất tử'},
 {n:'Xóa Vĩnh Viễn',b:'nguoiviet',cd:28,exec:.35,z:'bolt',k:'erase',d:'Con nào dưới 35% máu biến mất'},
 {n:'Tiếng Gầm',b:'trex',cd:20,stun:1.5,buff:[.5,8],k:'roar',d:'Cả đàn khựng lại, 8 giây tăng 50% sức đánh'},
 {n:'Phun Trào',b:'nuilua',cd:20,ticks:4,z:'fire',k:'erupt',d:'Đá lửa rơi 4 đợt'},
 {n:'Tiệc Kem',b:'banhkem',cd:18,heal:.2,stun:1,m:'ice',k:'snow',d:'Kem lạnh đổ xuống, hồi 20% máu'},
 {n:'Kẹo Dính',b:'nuhoang',cd:16,stun:2.5,pull:1,m:'bind',k:'web',d:'Dính chùm cả đàn 2,5 giây'},
 {n:'Phi Tiêu',at:1,cd:5,near:4,m:'bleed',k:'shur',d:'Ném trúng 4 con, làm chảy máu'},
 {n:'Cầu Lửa',at:4,cd:7,near:8,z:'fire',k:'ball',d:'Nổ cụm 8 con gần nhất'},
 {n:'Bom Nước',at:17,cd:9,push:12,m:'wet',k:'splash',d:'Tạt ướt cả đàn'},
 {n:'Tia Sét',at:18,cd:8,near:6,stun:.6,z:'bolt',k:'zap',d:'Giật chuyền 6 con'},
 {n:'Cắn Trộm',at:13,cd:8,near:3,heal:.06,z:'bite',k:'bite',d:'Cắn 3 con, hồi 6% máu'},
 {n:'Lọ Độc',at:5,cd:9,ticks:3,m:'poison',k:'venom',d:'Khói độc 3 đợt'},
 {n:'Lời Nguyền',at:24,cd:12,stun:1,m:'curse',k:'mind',d:'Nguyền cả đàn, khựng 1 giây'},
 {n:'Mưa Kiếm',at:28,cd:14,ticks:4,z:'slash',k:'swords',d:'Kiếm rơi 4 đợt khắp sân'},
 {n:'Gai Băng',at:11,cd:9,near:8,stun:1,m:'ice',k:'icy',d:'Đóng băng 8 con gần nhất'},
 {n:'Máu Điên',at:22,cd:20,sac:.15,buff:[.7,9],k:'mad',d:'Mất 15% máu, 9 giây tăng 70% sức đánh'},
 {n:'Vũ Điệu Gió',at:43,cd:20,haste:[.6,8],k:'wind',d:'8 giây đánh nhanh hơn 60%'},
 {n:'Khiên Xương',at:32,cd:20,ward:3.5,k:'bone',d:'3,5 giây không mất máu'},
 {n:'Bánh Mì Quỷ',at:8,cd:16,heal:.3,k:'eat',d:'Hồi ngay 30% máu'},
 {n:'Đàn Dơi',at:52,cd:16,ticks:5,heal:.02,z:'bite',k:'bats',d:'Đàn dơi cắn 5 đợt, mỗi đợt hồi 2% máu'},
 {n:'Thiên Thạch',at:74,cd:22,stun:1.5,z:'smash',k:'meteor',d:'Một tảng đá rất to'},
 {n:'Bão Sét',at:57,cd:17,ticks:5,z:'bolt',k:'storm',d:'5 đợt sét đánh khắp sân'},
 {n:'Nhà Tù Gai',at:38,cd:13,stun:2.4,near:12,m:'bind',k:'root',d:'Nhốt 12 con gần nhất 2,4 giây'},
 {n:'Gọi Nộ',at:63,cd:24,rage:45,k:'mad',d:'Thêm ngay 45 nộ'},
 {n:'Tia Thánh',at:68,cd:15,ticks:3,z:'light',k:'beam',d:'Cột sáng giáng xuống 3 lần'},
 {n:'Bẫy Vàng',at:47,cd:24,loot:[2,8],k:'gold',d:'8 giây quái rớt gấp 3 vàng'}];
const bossOf=b=>{for(let n=1;n<=10*REGIONS.length;n++)if(REGIONS[Math.floor((n-1)/10)].b[(n-1)%10+1]===b)return n;return 1e9};
const SLOT7=[1,4,8,14,25,40],SLOT_AT=[1,4,12,21,33,48];   // stages that open the six skill slots
const UPS={
 atk:{n:'Sức đánh',c:8,g:1.12,v:l=>5*1.055**l*(1+.12*l)},
 hp:{n:'Máu',c:8,g:1.12,v:l=>60*1.055**l*(1+.1*l)},
 reg:{n:'Hồi máu',c:14,g:1.135,v:l=>.8*1.055**l*(1+.15*l)},
 spd:{n:'Tốc đánh',c:60,g:1.32,max:50,v:l=>1+.02*l},
 crit:{n:'Chí mạng',c:70,g:1.3,max:60,v:l=>3+l},
 cdmg:{n:'Sát thương chí mạng',c:90,g:1.24,v:l=>200+8*l},
 gold:{n:'Thêm vàng',c:60,g:1.34,max:60,v:l=>5*l}};
// weapon kinds: same rarity and level whichever is held, the way of fighting changes. spd x dmg, full = foes hit at full strength, max = foes hit at all, cl = strength on the rest
const WEAPONS=[
 {k:'gay',n:'Gậy Khô',at:0,spd:1,dmg:1,full:2,max:7,cl:.5,z:'smash',d:'Cân bằng, dễ dùng',w:'Gì cũng được',bar:[3,3,3]},
 {k:'dao',n:'Song Dao',at:7,a7:5,spd:2.3,dmg:.62,full:1,max:3,cl:.5,crit:.12,z:'bite',d:'Đâm liên tục, hay chí mạng, trúng ít con',w:'Đánh boss',bar:[5,2,1]},
 {k:'riu',n:'Rìu Xoay',at:12,spd:.72,dmg:1.3,full:7,max:16,cl:.8,push:12,z:'slash',d:'Xoay một vòng, hất lùi cả đám',w:'Đàn đông',bar:[2,3,5]},
 {k:'cung',n:'Nỏ Quỷ',at:22,spd:1.15,dmg:1,range:110,line:1,max:12,cl:1,z:'bolt',d:'Bắn xuyên cả hàng từ xa, ít bị đánh',w:'Sống dai',bar:[3,3,3]},
 {k:'hai',n:'Lưỡi Hái',at:34,spd:.85,dmg:1.15,reach:16,full:4,max:11,cl:.7,exec:.15,leech:.004,z:'slash',d:'Quái dưới 15% máu chết luôn, hút máu',w:'Quái trâu',bar:[2,4,4]},
 {k:'bua',n:'Búa Sấm',at:48,spd:.5,dmg:2.9,full:3,max:14,cl:.45,stun:.7,z:'smash',d:'Rất chậm, rất đau, choáng cả vùng',w:'Boss, quái trâu',bar:[1,5,3]},
 {k:'truong',n:'Trượng Lửa',at:66,spd:.9,dmg:.85,range:110,blast:46,max:14,cl:1,skill:.5,z:'fire',d:'Bắn cầu lửa nổ cụm, chiêu mạnh hơn 50%',w:'Chơi chiêu',bar:[2,2,4]},
 {k:'xich',n:'Xích Địa Ngục',at:88,spd:.95,dmg:.95,reach:90,full:9,max:18,cl:.7,pull:10,z:'bite',d:'Quất dài nửa sân, kéo quái lại gần',w:'Đàn đông',bar:[3,3,5]}];
const WP=Object.fromEntries(WEAPONS.map(w=>[w.k,w])),WM_AT=[100,500,2000,8000,25000,80000,250000],WMV=10,wmLv=n=>WM_AT.filter(x=>(n||0)>=x).length;
const GEAR=[{k:'w',n:'Vũ khí',b:'atk',t:'sức đánh',f:1},{k:'a',n:'Giáp',b:'hp',t:'máu',f:1},{k:'h',n:'Mũ',b:'hp',t:'máu',f:.7},{k:'b',n:'Giày',b:'gold',t:'vàng',f:.45},{k:'r',n:'Nhẫn',b:'cdmg',t:'sát thương chí mạng',f:.6},{k:'n',n:'Dây chuyền',b:'exp',t:'kinh nghiệm',f:.35}];
const RARE=['Thường','Tốt','Hiếm','Sử thi','Huyền thoại','Thần thoại','Ma thần'],RVAL=[10,26,62,145,330,740,1700];
const SOULS=[
 {k:'atk',n:'Hồn Chiến Binh',t:'sức đánh',u:'%',v:12,c:6,g:1.17},{k:'hp',n:'Hồn Trâu Bò',t:'máu',u:'%',v:12,c:6,g:1.17},
 {k:'boss',n:'Hồn Săn Trùm',t:'sát thương lên boss',u:'%',v:10,c:12,g:1.22},{k:'skill',n:'Hồn Phù Thủy',t:'sát thương chiêu',u:'%',v:12,c:12,g:1.2},
 {k:'cdmg',n:'Hồn Sát Thủ',t:'sát thương chí mạng',u:'%',v:15,c:14,g:1.21},{k:'gold',n:'Hồn Tham Lam',t:'vàng',u:'%',v:10,c:10,g:1.2},
 {k:'exp',n:'Hồn Học Trò',t:'kinh nghiệm',u:'%',v:8,c:10,g:1.22},{k:'rage',n:'Hồn Nổi Loạn',t:'tốc độ đầy nộ',u:'%',v:6,c:16,g:1.35,max:25},
 {k:'guard',n:'Hồn Phản Xạ',t:'cơ hội phản đòn boss',u:'%',v:3,c:25,g:1.45,max:20},{k:'away',n:'Hồn Chăm Chỉ',t:'vàng lúc vắng mặt',u:'%',v:10,c:16,g:1.3,max:30}];
const CORES=[{k:'atk',n:'Ấn Hủy Diệt',t:'sức đánh',u:'%',v:25},{k:'hp',n:'Ấn Bất Tử',t:'máu',u:'%',v:25},{k:'gold',n:'Ấn Hoàng Kim',t:'vàng',u:'%',v:20},{k:'exp',n:'Ấn Trí Tuệ',t:'kinh nghiệm',u:'%',v:15},{k:'start',n:'Ấn Thời Gian',t:'ải bắt đầu sau chuyển sinh',u:'',v:2,max:20}];
const COSV=20;   // every costume bought also gives this much power for good
const COSTUMES=[
 {n:'Nông dân giả',c:150,b:'gold',v:15,t:'vàng'},{n:'Đội lốt gà',c:300,b:'exp',v:15,t:'kinh nghiệm'},{n:'Cướp biển',c:500,b:'gold',v:30,t:'vàng'},{n:'Phù thủy nhí',c:700,b:'skill',v:30,t:'sát thương chiêu'},
 {n:'Ninja',c:900,b:'cdmg',v:40,t:'sát thương chí mạng'},{n:'Ông già Noel',c:1200,b:'hp',v:40,t:'máu'},{n:'Bộ xương',c:1500,b:'boss',v:40,t:'sát thương lên boss'},{n:'Hoàng tử quỷ',c:2500,b:'atk',v:60,t:'sức đánh'},
 {n:'Ếch Con',c:3000,b:'gold',v:60,t:'vàng'},{n:'Đầu Bếp',m:25,b:'hp',v:50,t:'máu'},{n:'Thỏ Ngọc',c:4000,b:'exp',v:50,t:'kinh nghiệm'},{n:'Robot',m:45,b:'skill',v:60,t:'sát thương chiêu'},
 {n:'Phi Hành Gia',c:5500,b:'boss',v:60,t:'sát thương lên boss'},{n:'Võ Sĩ Đỏ',m:80,b:'cdmg',v:80,t:'sát thương chí mạng'},{n:'Kẻ Phá Mã',c:8000,b:'hp',v:90,t:'máu'},{n:'Thiên Thần Giả',m:140,b:'atk',v:100,t:'sức đánh'}];
const DUNGEONS=[
 {k:'gold',n:'Hầm Vàng',i:'i_gold',t:'vàng',r:3,w:['cuop16 heo6','cuop14 cho10','cuop20'],d:'Bọn cướp ôm vàng chạy, giết càng nhanh càng tốt'},
 {k:'stone',n:'Hầm Đá',i:'c_stone',t:'đá cường hóa',r:2,w:['nguoida12','nguoida10 nhenda8','nguoida18'],d:'Quái đá rất lì, rớt đá để nâng trang bị'},
 {k:'book',n:'Hầm Sách',i:'c_book',t:'sách chiêu',r:4,w:['sachma12','sachma10 phapsu8','phapsu12 sachma8'],d:'Thư viện bị ám, rớt sách để nâng chiêu'},
 {k:'soul',n:'Hầm Hồn',i:'c_soul',t:'linh hồn',r:2,w:['boxuong14','doi12 boxuong8','boxuong20'],d:'Nghĩa địa dưới lòng đất, đầy linh hồn'},
 {k:'rune',n:'Hầm Nguyên Tố',i:'e_fire',t:'ngọc nguyên tố',r:5,w:['yeubang12','yeubang8 mat6','mat12 yeubang8'],d:'Lò luyện của các vị thần, rớt ngọc để khảm'},
 {k:'egg',n:'Tổ Tinh Linh',i:'c_egg',t:'trứng tinh linh',r:1,w:['ong12 nam6','ong10 slime10','ong16 nam8'],d:'Ong canh tổ, lấy trứng rồi chạy'},
 {k:'dice',n:'Sòng Quỷ',i:'c_dice',t:'xúc xắc',r:8,w:['quylun14','quylun12 daulau6','quylun18 daulau4'],d:'Lũ quỷ lùn ăn gian'}];
const cnt=o=>sum({a:0,...o}),top_=(n,t)=>({t,p:s=>s.top,m:n,top:1});
const QUESTS=[
 {t:'Nâng Sức đánh 5 lần',p:s=>s.up.atk,m:5,go:'stat',a:'up:atk'},
 {t:'Nâng Máu 5 lần',p:s=>s.up.hp,m:5,go:'stat',a:'up:hp'},
 top_(2,'Qua ải 1-2'),
 {t:'Tung Phi Tiêu 2 lần',p:s=>s.n.sk,m:2,el:'#sk [data-s="0"]',gem:20},
 {...top_(3,'Hạ Vua Gà ở ải 1-3'),gem:30,it:{book:12}},
 {t:'Nâng ô chiêu 2 lần',p:s=>s.n.sup,m:2,go:'skill',a:'sup',gem:20},
 {...top_(6,'Hạ Bò Điên ở ải 1-6'),gem:40},
 {t:'Lên Lv.10, đổi dạng mới',p:s=>s.form,m:1,go:'evo',a:'trial',gem:50},
 {t:'Cầm Song Dao',p:s=>s.wpn.includes('dao')||cnt(s.wm)>(s.wm.gay||0)?1:0,m:1,go:'wp',a:'wield:dao',gem:20},
 top_(9,'Qua ải 1-9'),
 {t:'Gắn 1 nội tại',p:s=>s.pas.length,m:1,go:'pas',a:'pas:',gem:20},
 {...top_(10,'Hạ Hiệp Sĩ ở ải 1-10'),gem:80},
 top_(11,'Qua ải 2-1'),
 {t:'Mở rương 1 lượt',p:s=>s.n.pull,m:1,go:'chest',a:'open',gem:60},
 {t:'Cường hóa vũ khí 3 lần',p:s=>s.n.enh,m:3,go:'wp',a:'enh',gem:20,it:{stone:20}},
 {t:'Hóa quỷ 1 lần',p:s=>s.n.rage,m:1,el:'#rage',gem:30},
 {...top_(15,'Hạ Gấu Chúa ở ải 2-5'),gem:80},
 {t:'Thu nhận 1 đệ tử',p:s=>recruits(s),m:1,go:'pet',gem:40},
 top_(17,'Qua ải 2-7'),
 {t:'Nổ combo 3 lần',p:s=>s.n.combo,m:3,go:'combo',a:'pair:',gem:40},
 {...top_(20,'Hạ Thần Cây ở ải 2-10'),gem:100},
 {t:'Nâng Linh hồn 3 lần',p:s=>cnt(s.soul),m:3,go:'soul',a:'soul:atk',gem:20},
 top_(23,'Qua ải 3-3'),
 {t:'Chia 5 điểm Tiềm năng',p:s=>cnt(s.pt),m:5,go:'pt',a:'pt:str',gem:20},
 {...top_(25,'Hạ Nữ Hoàng Nhện ở ải 3-5'),gem:100},
 top_(26,'Qua ải 3-6'),
 {t:'Qua 1 tầng hầm ngục',p:s=>s.n.dun,m:1,go:'dun',a:'dun:',gem:50},
 top_(29,'Qua ải 3-9'),
 {t:'Mua 1 trang phục',p:s=>s.cos.length,m:1,go:'cos',a:'cos:0',gem:60},
 {...top_(30,'Hạ Khổng Lồ Pha Lê ở ải 3-10'),gem:120},
 {t:'Phản đòn boss 3 lần',p:s=>s.n.guard,m:3,how:'guard',gem:30},
 top_(32,'Qua ải 4-2'),
 {t:'Lên tầng 2 Tháp Vô Tận',p:s=>s.tower,m:1,go:'tower',a:'climb',gem:60},
 {t:'Ghép trang bị 3 lần',p:s=>s.n.merge,m:3,go:'wp',a:'mergeall',gem:60},
 top_(37,'Qua ải 4-7'),
 {t:'Học 3 thiên phú',p:s=>cnt(s.tree),m:3,go:'tree',a:'node',gem:20},
 {...top_(40,'Hạ Thần Anubis ở ải 4-10'),gem:200},
 top_(41,'Qua ải 5-1'),
 {t:'Ấp 1 tinh linh',p:s=>Object.keys(s.sp).length,m:1,go:'spirit',a:'hatch:1',gem:50,it:{egg:2}},
 top_(45,'Qua ải 5-5'),
 {t:'Cho 1 tướng ra trận',p:s=>s.genOn.length,m:1,go:'gen',a:'setgen',gem:60},
 {...top_(50,'Hạ Vua Loài Người ở ải 5-10'),gem:250},
 {t:'Đổ thuộc tính phụ 1 lần',p:s=>Object.keys(s.opt).length,m:1,go:'opt',a:'roll',gem:50,it:{dice:5}},
 top_(53,'Qua ải 6-3'),
 {t:'Đánh Trùm thế giới',p:s=>s.raid.best,m:1,go:'raid',a:'raid',gem:50},
 top_(57,'Qua ải 6-7'),
 {t:'Khảm 1 viên ngọc vào trang bị',p:s=>Object.keys(s.sock).length,m:1,go:'rune',a:'putr',gem:50,it:{rune:2}},
 {...top_(60,'Hạ Voi Ma Mút ở ải 6-10'),gem:300},
 {t:'Nổ combo 50 lần',p:s=>s.n.combo,m:50,go:'combo',gem:80},
 top_(62,'Qua ải 7-2'),
 {t:'Qua 5 phòng Mê Cung',p:s=>s.mzBest,m:5,go:'maze',a:'maze',gem:80},
 top_(67,'Qua ải 7-7'),
 {t:'Hạ 1 kẻ bị truy nã',p:s=>s.n.hunt,m:1,go:'hunt',a:'hunt:0',gem:60},
 {t:'Uống 3 bình thuốc quỷ',p:s=>s.brew,m:3,go:'shop',a:'drink',gem:100},
 {...top_(70,'Hạ Thần Mặt Trời ở ải 7-10'),gem:400},
 top_(72,'Qua ải 8-2'),
 {t:'Đặt 3 ấn lên bàn',p:s=>s.grid.filter(a=>a).length,m:3,go:'seal',a:'fills',gem:80},
 {t:'Chuyển sinh lần đầu',p:s=>s.reb,m:1,go:'reb',a:'reb',gem:200},
 {t:'Qua 12 phòng Mê Cung',p:s=>s.mzBest,m:12,go:'maze',a:'maze',gem:120},
 {t:'Có tướng 3 sao',p:s=>Math.max(0,...Object.values(s.gen).map(genStar)),m:3,go:'gen',gem:150},
 {...top_(80,'Hạ Vua Biển ở ải 8-10'),gem:400},
 {t:'Xây Ngai Vàng cấp 2',p:s=>s.cas.throne||0,m:2,go:'castle',a:'build:throne',gem:100},
 {t:'Qua 10 Ác Mộng',p:s=>cnt(s.nm),m:10,go:'castle',a:'night:',gem:200},
 {t:'Hạ 20 kẻ bị truy nã',p:s=>s.n.hunt,m:20,go:'hunt',gem:250},
 {t:'Qua 20 phòng Mê Cung',p:s=>s.mzBest,m:20,go:'maze',gem:250},
 {...top_(90,'Hạ Quỷ Vương Cũ ở ải 9-10'),gem:600},
 {t:'Nổ combo 2000 lần',p:s=>s.n.combo,m:2000,go:'combo',gem:400},
 {...top_(100,'Hạ Mãng Xà ở ải 10-10'),gem:800},
 {...top_(110,'Hạ Hoàng Đế Máy ở ải 11-10'),gem:800},
 {...top_(120,'Hạ Hố Đen ở ải 12-10'),gem:800},
 {...top_(130,'Hạ Người Viết Game ở ải 13-10'),gem:1000},
 {...top_(140,'Hạ Chúa Núi Lửa ở ải 14-10'),gem:1000},
 {...top_(150,'Hạ Nữ Hoàng Kẹo ở ải 15-10'),gem:2000},
 ...Array.from({length:30},(_,i)=>({...top_(160+i*10,'Qua ải '+((15+i)%15+1)+'-10 '+'★'.repeat(1+Math.floor(i/15))),gem:1000}))];
const QV=8;   // the path was rewritten here: an old save starts at the first quest it has not done
const DAILY=[{k:'kill',t:'Hạ 400 quái',m:400,gem:20},{k:'boss',t:'Hạ 8 trùm',m:8,gem:20},{k:'up',t:'Nâng chỉ số 30 lần',m:30,gem:15},{k:'guard',t:'Phản đòn 20 lần',m:20,gem:25},{k:'dun',t:'Đánh hầm ngục 3 lần',m:3,gem:25}];
const ACHIEVE=[
 {k:'kill',t:'Hạ quái',v:s=>s.n.kill,s:[100,1000,5000,20000,1e5,5e5]},{k:'boss',t:'Hạ trùm',v:s=>s.n.boss,s:[5,25,100,400,1500]},{k:'top',t:'Ải cao nhất',v:s=>s.top,s:[10,20,30,40,50,60,70,80,90,100,110,120,130,140,150,175,200,225,250,275,300,350,400,450]},
 {k:'lv',t:'Level',v:s=>s.lv,s:[10,50,100,150,200,300,400,500]},{k:'combo',t:'Nổ combo',v:s=>s.n.combo,s:[10,100,500,2000,10000]},{k:'wm',t:'Cấp thành thạo vũ khí',v:s=>Object.values(s.wm).reduce((a,n)=>a+wmLv(n),0),s:[2,6,12,20,35,56]},{k:'guard',t:'Phản đòn boss',v:s=>s.n.guard,s:[10,50,200,1000]},{k:'brk',t:'Phá thế gồng của boss',v:s=>s.n.brk,s:[5,25,100,400]},
 {k:'hunt',t:'Hạ kẻ bị truy nã',v:s=>s.n.hunt,s:[3,15,50,150,400]},{k:'night',t:'Qua Ác Mộng',v:s=>sum({a:0,...s.nm}),s:[3,10,25,50,90]},{k:'med',t:'Sao huy chương',v:s=>Object.values(s.med).reduce((a,m)=>a+medN(m),0),s:[5,15,30,50,81]},{k:'tower',t:'Tầng tháp',v:s=>s.tower,s:[5,15,30,50,80,120]},{k:'elite',t:'Hạ tinh anh',v:s=>s.n.elite,s:[10,100,500,2000]},{k:'pet',t:'Đệ tử thu nhận',v:s=>recruits(s),s:[3,10,20,37,47,57,67,77]},{k:'pull',t:'Mở rương',v:s=>s.n.pull,s:[5,25,100,400]},{k:'reb',t:'Chuyển sinh',v:s=>s.reb,s:[1,3,5,10,20]},{k:'play',t:'Giờ chơi',v:s=>Math.floor(s.play/3600),s:[1,5,20,60]}];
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
 {n:'Chuông Gọi Bầy',d:l=>`Đệ tử đánh đau hơn ${40*l}%`},{n:'Giày Gió',d:l=>`Chạy nhanh hơn ${12*l}%`},{n:'Mắt Diều Hâu',d:l=>`Cơ hội phản đòn boss thêm ${3*l}%`},{n:'Ấn Cuồng Nộ',d:l=>`Vào ải có sẵn ${8*l}% nộ`},
 {n:'Móng Vuốt Cổ',d:l=>`Chém trúng đủ đòn thêm ${l} con`},{n:'Sách Cấm',d:l=>`Chiêu hồi nhanh hơn ${4*l}%`},{n:'Vương Miện Gãy',d:l=>`Phản đòn đau hơn ${25*l}%`},{n:'Tim Rồng',d:l=>`Hóa quỷ lâu thêm ${l} giây`}];
const RELMAX=5,relCost=l=>[12,20,40,80,150][l];
// ---- points from levels: one a level, spent by hand, the limit grows with the form
const PTS=[{k:'str',n:'Sức',i:'i_atk',b:'atk',v:2,t:'sức đánh'},{k:'vit',n:'Bền',i:'i_hp',b:'hp',v:2,t:'máu'},{k:'hit',n:'Hiểm',i:'cdmg',b:'cdmg',v:2,t:'sát thương chí mạng'},{k:'wis',n:'Trí',i:'s2',b:'skill',v:2,t:'sát thương chiêu'},{k:'luck',n:'Lộc',i:'i_gold',b:'gold',v:2,t:'vàng'}],ptCap=f=>15+12*f;
// ---- the memory tree: three branches, every node needs enough points already in its branch
const TREE=[{k:'f',n:'Cuồng Nộ',c:'r5',l:[
  {k:'f1',n:'Lửa Giận',m:15,at:0,v:6,d:v=>`+${v}% sức đánh`},{k:'f2',n:'Điểm Chết',m:10,at:5,v:10,d:v=>`+${v}% sát thương chí mạng`},{k:'f3',n:'Song Kiếm',m:5,at:12,v:5,d:v=>`${v}% đánh thêm một nhát`},{k:'f4',n:'Ma Lực',m:10,at:17,v:8,d:v=>`+${v}% sát thương chiêu`},{k:'f5',n:'Chém Lan',m:3,at:26,v:1,d:v=>`Trúng đủ đòn thêm ${v} con`},{k:'f6',n:'Kết Liễu',m:5,at:32,v:15,d:v=>`+${v}% lên boss dưới 30% máu`},{k:'f7',n:'CUỒNG SÁT',m:1,at:42,v:1,d:()=>'+50% sức đánh, -25% máu'}]},
 {k:'l',n:'Bất Tử',c:'r1',l:[
  {k:'l1',n:'Da Dày',m:15,at:0,v:6,d:v=>`+${v}% máu`},{k:'l2',n:'Tái Sinh',m:10,at:5,v:15,d:v=>`+${v}% hồi máu`},{k:'l3',n:'Hút Máu',m:5,at:12,v:2,d:v=>`Mỗi nhát hồi ${v/10}% máu`},{k:'l4',n:'Mắt Thần',m:5,at:17,v:4,d:v=>`Cơ hội phản đòn boss thêm ${v}%`},{k:'l5',n:'Gan Lì',m:5,at:24,v:7,d:v=>`Tuyệt chiêu của boss đỡ đau ${v}%`},{k:'l6',n:'Gai Ngược',m:5,at:30,v:40,d:v=>`Bị đánh thì phản ${v}% sức đánh`},{k:'l7',n:'LIỀU MẠNG',m:1,at:38,v:1,d:()=>'Càng ít máu đánh càng đau, tới +80%'}]},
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
const GEN={vuaga:['fire','all'],bo:['fire','one'],hiepsi:['fire','ward'],gau:['poison','one'],cay:['poison','heal'],nhenchua:['dark','stun'],rong:['fire','all'],phale:['light','ward'],yeti:['ice','stun'],mamut:['ice','one'],saucat:['bolt','all'],anubis:['dark','buff'],vua:['light','gold'],daithiensu:['light','heal'],mattroi:['light','all'],bachtuoc:['ice','stun'],vuabien:['ice','buff'],chobadau:['fire','one'],quyvuong:['dark','rage'],echtinh:['poison','heal'],mangxa:['poison','all'],comay:['bolt','one'],hoangdemay:['bolt','buff'],mengoai:['light','stun'],hoden:['dark','all'],manxanh:['bolt','ward'],nguoiviet:['dark','rage'],trex:['poison','one'],nuilua:['fire','all'],banhkem:['ice','heal'],nuhoang:['light','buff']};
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
// the streak: every boss blow turned back adds one, every blow taken removes one, a death takes 3. Never saved. BLK = how often a blow is turned back
const STK={max:10,atk:.05,def:.03,pay:.06},BLK=.45;
// three medals a boss, kept for good: beaten, no trick missed, under 30 seconds
const MEDAL=[{b:1,t:'Hạ được nó'},{b:2,t:'Còn trên nửa máu'},{b:4,t:'Xong trong 30 giây'}],MEDV=2,medN=m=>(m&1)+(m>>1&1)+(m>>2&1);
// when each page of the menu opens (farthest stage reached)
// what opens after which stage: one new thing at a time, a few minutes apart
const OPEN={skill:3,evo:4,gear:6,wp:6,pas:9,chest:11,arm:11,rage:12,book:13,map:13,pet:14,daily:16,ach:16,store:16,combo:17,acc:18,soul:20,pt:23,dun:26,cos:29,tower:32,chal:32,relic:33,tree:37,spirit:41,gen:45,reb:48,core:48,opt:50,raid:53,rune:57,maze:62,hunt:67,shop:67,seal:72,castle:80};
// the older, faster table: a save made under it keeps everything it already had
const OPEN7={skill:1,pet:2,store:3,daily:3,ach:3,gear:4,arm:4,acc:4,book:4,wp:4,soul:6,chest:7,pt:8,dun:9,tower:10,chal:10,relic:10,tree:12,cos:13,spirit:14,opt:16,raid:18,gen:20,rune:22,maze:26,hunt:28,shop:28,reb:30,core:30,seal:34,castle:40,combo:0,evo:0,map:0,rage:0};
// where things used to open: someone who already had a page keeps it
const WAS={soul:3,pt:4,tree:5,relic:10,rune:10,core:30,spirit:13,dun:8,tower:10,raid:12,reb:20,pet:2,chest:3,skill:3,gear:3,arm:3,acc:3,chal:10,cos:3,book:2,store:6,gen:20,maze:24,seal:34,hunt:15,shop:15,castle:40,opt:16,wp:3,daily:0,ach:0};
const TOWER=['vuaga','bo','gau','hiepsi','saucat','nhenchua','cay','yeti','rong','phale','anubis','mamut','vua','daithiensu','mattroi','bachtuoc','vuabien','chobadau','quyvuong','echtinh','mangxa','comay','hoangdemay','mengoai','hoden','manxanh','nguoiviet','trex','nuilua','banhkem','nuhoang'];
const PET_AT=[120,600,3000,12000,50000];   // kills of one kind for each star
const HERO_X=70,EDGE=320,LANES=[-28,-15,-3,10,24,38],RST=10*REGIONS.length;
// hit = seconds of one blow, hpK and atkK = powers of ten of health and blows at stages 1, 11, 21... (found by sim.js, see calib.js)
const CROWD={hp:1,atk:.1,rw:.085,run:130,walk:66};
const BAL={hit:.72,wave:[-.45,-.35,-.25,-.12,.05,-.05,.08,.18,.28,.42],ea:[[1,1],[50,1],[55,1.15],[60,1.27],[65,1.25],[70,1.19],[75,1.11],[80,1.01],[85,0.778],[90,0.583],[95,0.755],[100,0.92],[105,0.928],[110,0.912],[115,0.938],[120,0.926],[125,0.943],[130,0.9]],ez:[[1,0.6],[3,0.38],[6,0.27],[10,0.215],[15,0.15],[20,0.105],[25,0.072],[30,0.05],[38,0.036],[47,0.034],[50,0.042],[55,0.0559],[60,0.0716],[65,0.0485],[70,0.0316],[75,0.0281],[80,0.0241],[85,0.0313],[90,0.0391],[95,0.0725],[100,0.129],[105,0.164],[110,0.199],[115,0.284],[120,0.39],[125,0.636],[130,1]],hpK:[0.362,1.568,2.264,2.889,3.629,4.672,5.454,6.109,6.487,8.159,9.149,11.5,13.77,16.184,19.12,21.754,23.996,25.864,27.999,29.966,31.751,33.297,34.484,35.657,36.887,37.999,39.103,40.198,41.285,42.364,43.435,44.501,45.563,46.62,47.674,48.723,49.768,50.808,51.847,52.883,53.917,54.95,55.98,57.009,58.035,59.06,60.082,61.103],atkK:[-0.387,0.499,0.952,1.356,1.861,2.538,3.115,3.64,4.207,5.468,6.223,8.119,10.131,12.069,14.142,16.183,18.322,19.924,21.697,23.352,24.857,26.155,27.168,28.16,29.216,30.163,31.106,32.043,32.976,33.903,34.826,35.747,36.666,37.584,38.501,39.416,40.33,41.243,42.154,43.065,43.974,44.883,45.79,46.696,47.602,48.506,49.41,50.312],gold0:4.4,goldG:1.47,exp0:6,expG:1.33,need0:22,needG:1.105,bossHp:55,chiefHp:24,bossAtk:3.1,bossTime:60,rageTime:10};
const KN=[1,2,3,5,7,10,13,16,20,25,30,...Array.from({length:60},(_,i)=>40+i*10)];
// between two knots the powers of ten grow in a straight line, past the last one they keep the last slope
const knot=(K,n)=>{let i=0;while(i<K.length-2&&n>KN[i+1])i++;const x=(n-KN[i])/(KN[i+1]-KN[i]);return 10**(K[i]+(K[i+1]-K[i])*x)};
const sum=a=>Object.values(a).reduce((x,y)=>x+y,0),stars=k=>PET_AT.filter(x=>k>=x).length,recruits=s=>Object.values(s.kills).filter(k=>k>=PET_AT[0]).length;

// the guide: what a page gives, then what to do there. Shown the first time a page is opened and in the handbook
// inner skills: nothing to press, they work by themselves. l = level from 1
const cm_=x=>String(x).replace('.',',');
const PAS=[{k:'leech',n:'Hút Máu',i:'s7',at:10,d:l=>`Mỗi nhát chém hồi ${cm_((.4+.1*l).toFixed(1))}% máu`},
 {k:'boomc',n:'Nổ Xác',i:'s9',at:14,d:l=>`Quái chết có ${13+2*l}% nổ tung, trúng cả đám quanh nó`},
 {k:'fifth',n:'Nhát Thứ Năm',i:'s3',at:19,d:l=>`Cứ 5 nhát có một nhát đau gấp ${cm_((2.5+.25*l).toFixed(2))}`},
 {k:'frenzy',n:'Khát Máu',i:'i_spd',at:24,d:l=>`Mỗi mạng hạ được đánh nhanh thêm 3%, tối đa ${3*(7+l)}%`},
 {k:'stone',n:'Da Đá',i:'g_a3',at:29,d:l=>`Dưới 40% máu thì bớt ${Math.min(60,25+2*l)}% đòn phải nhận`},
 {k:'hunter',n:'Săn Trùm',i:'s10',at:35,d:l=>`Trùm còn nửa máu thì mày đánh đau thêm ${18+3*l}%`},
 {k:'quick',n:'Tay Nhanh',i:'s2',at:41,d:l=>`Mỗi mạng hạ được, mọi chiêu hồi nhanh ${cm_((.1+.02*l).toFixed(2))} giây`},
 {k:'thorn',n:'Gai Ngược',i:'s4',at:46,d:l=>`Bị đánh trúng thì đâm trả ${100+20*l}% sức đánh`},
 {k:'storm',n:'Sét Theo Bước',i:'s18',at:52,d:l=>`Cứ 5 giây sét đánh 2 con khỏe nhất, ${250+40*l}% sức đánh`},
 {k:'shield',n:'Khiên Vào Trận',i:'g_r3',at:59,d:l=>`Gặp trùm là có khiên ${cm_((2+.3*l).toFixed(1))} giây`},
 {k:'twin',n:'Song Ảnh',i:'cdmg',at:66,d:l=>`${8+l}% mỗi nhát chém có bóng chém theo thêm lần nữa`},
 {k:'blood',n:'Máu Nóng',i:'i_rage',at:78,d:l=>`Nộ đầy nhanh hơn ${25+5*l}%`}];
const PSLOT=[10,28,60],PASMAX=20,pasCost=l=>Math.round(5*1.28**l);
const TIP={pas:['Không cần bấm, tự có tác dụng mãi',['Bấm Gắn để mang theo','Có 3 chỗ, mở dần theo ải','Dùng sách để nâng cấp']],combo:['Hai chiêu đi cặp thì nổ to gấp đôi',['Chiêu thứ nhất làm quái dính độc, đóng băng, chảy máu...','Chiêu thứ hai đúng cặp đánh vào là nổ']],stat:['Đổi vàng lấy sức mạnh, làm liên tục',['Bấm giá vàng để nâng, giữ tay để nâng nhanh','Quái lâu chết: nâng Sức đánh','Hay gục: nâng Máu']],
 skill:['Chiêu tự bung khi hồi xong',['Chạm vào một chiêu rồi bấm Mang','Nâng theo Ô: đổi chiêu không mất cấp','Lười thì bấm Xếp giùm']],
 wp:['Độ hiếm cho đánh đau, loại cho cách đánh',['Dùng đá cường hóa vũ khí','Đủ 5 cái giống nhau thì bấm Ghép hết','Kéo xuống chọn loại: một để đánh quái, một để đánh boss']],
 evo:['Lên dạng: sức mạnh gấp đôi và có thêm khả năng mới',['Cày cho đủ level','Bấm Thử thách, thắng bóng của mình']],
 pet:['Quái bị hạ nhiều sẽ theo làm đệ tử',['Hạ 120 con cùng loại là nó theo','Bấm vào hình để mang theo']],
 arm:['Giáp, mũ tăng máu. Giày tăng vàng',['Tự mặc món tốt nhất','Đủ 5 món giống nhau thì bấm Ghép hết']],acc:['Nhẫn, dây chuyền',['Ghép và cường hóa y như giáp']],chal:['Tháp, Mê Cung, Trùm, Truy nã, Lâu đài',['Chấm đỏ là còn lượt chơi']],
 soul:['Sức mạnh mua bằng linh hồn, giữ mãi mãi',['Quái và boss rớt linh hồn','Nâng Hồn Chiến Binh trước']],
 chest:['Dùng kim cương mở rương lấy đồ',['Mỗi lượt 10 món','Mở nhiều thì rương lên cấp, ra đồ xịn hơn']],
 pt:['Mỗi level cho 1 điểm tự chia',['Sức để đánh đau, Bền để sống lâu','Chia nhầm thì tẩy lại được']],
 dun:['Dùng chìa vào lấy đúng thứ đang thiếu',['Mỗi lượt 1 chìa, dọn sạch trong 60 giây','Tầng đã qua thì bấm Quét cho nhanh','20 phút có 1 chìa']],
 tower:['Mỗi tầng một trùm, không tốn gì',['Lên tầng lấy bụi cổ vật','Thua không mất gì, mạnh lên quay lại']],
 relic:['12 món cổ vật, mỗi món đổi một luật chơi',['Lấy bụi ở Tháp','Đúc món nào hợp cách đánh của mình']],
 tree:['Ba nhánh, không đủ điểm để học hết',['Mỗi ải mới cho 1 điểm thiên phú','Dồn một nhánh để tới ô cuối rất mạnh']],
 cos:['Mua một bộ là mạnh thêm 20% mãi mãi',['Có cộng thêm chỉ số riêng','Mặc bộ nào cũng được, bộ khác vẫn tính']],
 spirit:['Tinh linh bay theo, mỗi con một phép',['Ấp trứng, trùng thì lên sao','Chỉ con đang mang mới có phép']],
 opt:['Đổ xúc xắc để đồ có thêm chỉ số',['Khóa dòng đẹp rồi đổ tiếp','Đồ bậc cao có nhiều dòng hơn']],
 raid:['Mỗi ngày một trùm, 3 lượt, không thua được',['Đánh càng đau trong 60 giây càng nhiều quà']],
 gen:['Boss đã hạ nhảy vào đánh giúp',['Chọn tướng để ra trận','2 tướng cùng hệ thì mạnh hơn']],
 rune:['Khảm ngọc vào đồ, ngọc ở vũ khí là hệ đòn đánh',['Chọn ô đồ, bấm viên ngọc','Dùng hệ mà vùng đó sợ','3 viên giống nhau ghép lên cấp']],
 maze:['Đi từng phòng, mỗi phòng chọn một bùa',['Mỗi ngày 2 lượt','Gục vẫn giữ quà']],
 hunt:['Boss cũ quay lại với luật riêng',['Hạ được thì nhận xu đen']],shop:['Tiêu xu đen',['Thuốc Quỷ mạnh lên mãi mãi','Hàng đổi mỗi ngày']],
 reb:['Đi lại từ đầu nhưng mạnh hơn hẳn',['Làm khi kẹt lâu','Chỉ mất vàng, ải và chỉ số mua bằng vàng']],core:['Tiêu ma hạch có từ chuyển sinh',['Mỗi viên nâng một ấn, giữ mãi']],
 seal:['Bàn 3x3, xếp khéo thì mạnh gấp đôi',['Ba ấn cùng loại thẳng hàng: gấp đôi','Lười thì bấm Xếp giùm']],
 castle:['Lâu đài làm ra đồ mỗi giờ, cả lúc tắt game',['Đánh Ác Mộng lấy đá mộng','Dùng đá xây phòng, nhớ vào thu']],
 map:['Chọn ải và vùng',['Bấm ải đã qua để quay lại cày','Mỗi boss có 3 sao, mỗi sao cộng 2% sức mạnh','Thua boss không mất công: lần sau nó còn bị thương','Giữa ải đôi khi có sao rơi, đền quỷ, bầy quái tháo chạy']],daily:['Việc mỗi ngày, nhận kim cương',['Xong hết có thêm quà']],ach:['Mốc dài hạn, xong thì nhận kim cương',['Cứ chơi, tới mốc thì vào nhận']],book:['Các loài đã gặp',['Mỗi sao của một loài cộng 4% sức mạnh']],store:['Mọi thứ đang có',['Bấm vào từng loại để biết kiếm ở đâu']]};
// small skills come one by one, never two new things on the same stage
const SKAT={32:8,36:17,43:12,39:22,35:27,33:32,34:34,40:36,37:39,38:42,42:44,47:47,41:49,50:51,44:54,46:57,48:63,49:68,45:74};
SKILLS.forEach((s,i)=>{s.at??=bossOf(s.b);s.a7=s.b?s.at:1;if(SKAT[i])s.at=SKAT[i];const t=s.near?s.near<2?2.6:s.near<4?1.7:s.near<7?1.15:.85:.5;s.help=!s.m&&!s.z;s.mul=s.help?0:Math.round(10*t*s.cd*(1+s.at/150)*(s.m?.72:1)*(s.exec||s.ward||s.heal>.1?.8:1)*(s.stun>2?.8:1)/(s.ticks||1))/10;if(s.k==='roar')s.mul=Math.round(4*s.cd)/10});

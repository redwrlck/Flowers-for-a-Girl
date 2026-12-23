import {Model,pi,noise,clamp,ease,jade,brass,type Point} from './engine'

export const catalog=[
  {name:'Chocolate Cosmos',kind:'cosmos',count:8,radius:151,width:60,bend:42,colors:['#210f18','#341322','#511b2d','#752842','#98415a','#c67b87']},
  {name:'Bleeding Heart',kind:'heart',count:2,radius:112,width:65,bend:-89,colors:['#25101b','#391321','#581a30','#78213d','#a13c59','#ce7485']},
  {name:'Black Hellebore',kind:'rose',count:5,radius:144,width:86,bend:64,colors:['#191520','#302535','#46364a','#62495c','#876373','#b89498']},
  {name:'Black Scabiosa',kind:'scabiosa',count:27,radius:136,width:21,bend:-46,colors:['#190f1c','#301429','#481e3b','#61264d','#8b4068','#af7192']},
  {name:'Black Lily',kind:'lily',count:6,radius:161,width:35,bend:28,colors:['#19121f','#2b1d34','#422845','#603656','#83476d','#bd7f99']},
  {name:'Black Bat Flower',kind:'bat',count:2,radius:148,width:68,bend:20,colors:['#1d1121','#301b34','#492a44','#673853','#975173','#c98da5']},
  {name:'Snake’s Head Fritillary',kind:'bell',count:6,radius:94,width:40,bend:-74,colors:['#211624','#422038','#613349','#82415e','#b26b84','#e4aac1']},
  {name:'Black Calla Lily',kind:'arum',count:1,radius:100,width:82,bend:-45,colors:['#170f19','#301320','#531827','#732436','#a04355','#c68084']},
  {name:'Queen of Night Tulip',kind:'lily',count:6,radius:125,width:58,bend:4,colors:['#170f1c','#291a2c','#3e2940','#57364e','#784960','#a16b7a']},
  {name:'Black Hollyhock',kind:'scabiosa',count:18,radius:100,width:26,bend:8,colors:['#1e1018','#321621','#4b1e2c','#68283a','#87404d','#ad6870']},
  {name:'Black Velvet Petunia',kind:'cosmos',count:5,radius:106,width:58,bend:-16,colors:['#130f1b','#211629','#34223e','#4a3056','#68436f','#947194']},
  {name:'Black Baccara Rose',kind:'rose',count:7,radius:126,width:64,bend:-30,colors:['#1d1019','#321522','#4a1b2b','#662238','#87314a','#ad5364']},
  {name:'Red Spider Lily',kind:'lily',count:6,radius:120,width:14,bend:-65,colors:['hsl(355,58%,10%)','hsl(357,58%,17%)','hsl(359,58%,26%)','hsl(361,58%,36%)','hsl(363,42%,51%)','hsl(365,42%,72%)']},
  {name:'Golden Spider Lily',kind:'lily',count:6,radius:137,width:18,bend:-28,colors:['hsl(41,58%,10%)','hsl(43,58%,17%)','hsl(45,58%,26%)','hsl(47,58%,36%)','hsl(49,42%,51%)','hsl(51,42%,72%)']},
  {name:'Guernsey Lily',kind:'lily',count:6,radius:154,width:22,bend:9,colors:['hsl(345,58%,10%)','hsl(347,58%,17%)','hsl(349,58%,26%)','hsl(351,58%,36%)','hsl(353,42%,51%)','hsl(355,42%,72%)']},
  {name:'Flame Lily',kind:'lily',count:6,radius:132,width:26,bend:46,colors:['hsl(12,58%,10%)','hsl(14,58%,17%)','hsl(16,58%,26%)','hsl(18,58%,36%)','hsl(20,42%,51%)','hsl(22,42%,72%)']},
  {name:'Tiger Lily',kind:'lily',count:6,radius:149,width:30,bend:-48,colors:['hsl(24,58%,10%)','hsl(26,58%,17%)','hsl(28,58%,26%)','hsl(30,58%,36%)','hsl(32,42%,51%)','hsl(34,42%,72%)']},
  {name:'Turk’s Cap Lily',kind:'lily',count:6,radius:127,width:34,bend:-11,colors:['hsl(335,58%,10%)','hsl(337,58%,17%)','hsl(339,58%,26%)','hsl(341,58%,36%)','hsl(343,42%,51%)','hsl(345,42%,72%)']},
  {name:'Goldband Lily',kind:'lily',count:6,radius:144,width:14,bend:26,colors:['hsl(48,58%,10%)','hsl(50,58%,17%)','hsl(52,58%,26%)','hsl(54,58%,36%)','hsl(56,42%,51%)','hsl(58,42%,72%)']},
  {name:'Leopard Lily',kind:'lily',count:6,radius:122,width:18,bend:63,colors:['hsl(21,58%,10%)','hsl(23,58%,17%)','hsl(25,58%,26%)','hsl(27,58%,36%)','hsl(29,42%,51%)','hsl(31,42%,72%)']},
  {name:'Blood Lily',kind:'lily',count:6,radius:139,width:22,bend:-31,colors:['hsl(0,58%,10%)','hsl(2,58%,17%)','hsl(4,58%,26%)','hsl(6,58%,36%)','hsl(8,42%,51%)','hsl(10,42%,72%)']},
  {name:'Aztec Lily',kind:'lily',count:6,radius:156,width:26,bend:6,colors:['hsl(355,58%,10%)','hsl(357,58%,17%)','hsl(359,58%,26%)','hsl(361,58%,36%)','hsl(363,42%,51%)','hsl(365,42%,72%)']},
  {name:'Scarborough Lily',kind:'lily',count:6,radius:134,width:30,bend:43,colors:['hsl(7,58%,10%)','hsl(9,58%,17%)','hsl(11,58%,26%)','hsl(13,58%,36%)','hsl(15,42%,51%)','hsl(17,42%,72%)']},
  {name:'Blue Passionflower',kind:'cosmos',count:10,radius:151,width:37,bend:-51,colors:['hsl(245,58%,10%)','hsl(247,58%,17%)','hsl(249,58%,26%)','hsl(251,58%,36%)','hsl(253,42%,51%)','hsl(255,42%,72%)']},
  {name:'Red Passionflower',kind:'cosmos',count:10,radius:129,width:25,bend:-14,colors:['hsl(355,58%,10%)','hsl(357,58%,17%)','hsl(359,58%,26%)','hsl(361,58%,36%)','hsl(363,42%,51%)','hsl(365,42%,72%)']},
  {name:'Maypop',kind:'cosmos',count:10,radius:146,width:29,bend:23,colors:['hsl(268,58%,10%)','hsl(270,58%,17%)','hsl(272,58%,26%)','hsl(274,58%,36%)','hsl(276,42%,51%)','hsl(278,42%,72%)']},
  {name:'Winged Passionflower',kind:'cosmos',count:10,radius:124,width:33,bend:60,colors:['hsl(340,58%,10%)','hsl(342,58%,17%)','hsl(344,58%,26%)','hsl(346,58%,36%)','hsl(348,42%,51%)','hsl(350,42%,72%)']},
  {name:'Giant Granadilla',kind:'cosmos',count:10,radius:141,width:37,bend:-34,colors:['hsl(310,58%,10%)','hsl(312,58%,17%)','hsl(314,58%,26%)','hsl(316,58%,36%)','hsl(318,42%,51%)','hsl(320,42%,72%)']},
  {name:'Sweet Granadilla',kind:'cosmos',count:10,radius:158,width:25,bend:3,colors:['hsl(275,58%,10%)','hsl(277,58%,17%)','hsl(279,58%,26%)','hsl(281,58%,36%)','hsl(283,42%,51%)','hsl(285,42%,72%)']},
  {name:'Love in a Mist',kind:'cosmos',count:12,radius:136,width:29,bend:40,colors:['hsl(215,58%,10%)','hsl(217,58%,17%)','hsl(219,58%,26%)','hsl(221,58%,36%)','hsl(223,42%,51%)','hsl(225,42%,72%)']},
  {name:'Persian Cornflower',kind:'cosmos',count:12,radius:153,width:33,bend:-54,colors:['hsl(295,58%,10%)','hsl(297,58%,17%)','hsl(299,58%,26%)','hsl(301,58%,36%)','hsl(303,42%,51%)','hsl(305,42%,72%)']},
  {name:'Mountain Bluet',kind:'cosmos',count:12,radius:131,width:37,bend:-17,colors:['hsl(244,58%,10%)','hsl(246,58%,17%)','hsl(248,58%,26%)','hsl(250,58%,36%)','hsl(252,42%,51%)','hsl(254,42%,72%)']},
  {name:'Stokes’ Aster',kind:'cosmos',count:12,radius:148,width:25,bend:20,colors:['hsl(255,58%,10%)','hsl(257,58%,17%)','hsl(259,58%,26%)','hsl(261,58%,36%)','hsl(263,42%,51%)','hsl(265,42%,72%)']},
  {name:'Blue Lace Flower',kind:'cosmos',count:12,radius:126,width:29,bend:57,colors:['hsl(224,58%,10%)','hsl(226,58%,17%)','hsl(228,58%,26%)','hsl(230,58%,36%)','hsl(232,42%,51%)','hsl(234,42%,72%)']},
  {name:'Black Arum',kind:'arum',count:1,radius:143,width:70,bend:-37,colors:['hsl(278,58%,10%)','hsl(280,58%,17%)','hsl(282,58%,26%)','hsl(284,58%,36%)','hsl(286,42%,51%)','hsl(288,42%,72%)']},
  {name:'Dragon Arum',kind:'arum',count:1,radius:121,width:70,bend:0,colors:['hsl(336,58%,10%)','hsl(338,58%,17%)','hsl(340,58%,26%)','hsl(342,58%,36%)','hsl(344,42%,51%)','hsl(346,42%,72%)']},
  {name:'Voodoo Lily',kind:'arum',count:1,radius:138,width:70,bend:37,colors:['hsl(320,58%,10%)','hsl(322,58%,17%)','hsl(324,58%,26%)','hsl(326,58%,36%)','hsl(328,42%,51%)','hsl(330,42%,72%)']},
  {name:'Titan Arum',kind:'arum',count:1,radius:155,width:70,bend:-57,colors:['hsl(354,58%,10%)','hsl(356,58%,17%)','hsl(358,58%,26%)','hsl(360,58%,36%)','hsl(362,42%,51%)','hsl(364,42%,72%)']},
  {name:'Konjac',kind:'arum',count:1,radius:133,width:70,bend:-20,colors:['hsl(329,58%,10%)','hsl(331,58%,17%)','hsl(333,58%,26%)','hsl(335,58%,36%)','hsl(337,42%,51%)','hsl(339,42%,72%)']},
  {name:'Flamingo Flower',kind:'arum',count:1,radius:150,width:70,bend:17,colors:['hsl(358,58%,10%)','hsl(360,58%,17%)','hsl(362,58%,26%)','hsl(364,58%,36%)','hsl(366,42%,51%)','hsl(368,42%,72%)']},
  {name:'Pigtail Anthurium',kind:'arum',count:1,radius:128,width:70,bend:54,colors:['hsl(4,58%,10%)','hsl(6,58%,17%)','hsl(8,58%,26%)','hsl(10,58%,36%)','hsl(12,42%,51%)','hsl(14,42%,72%)']},
  {name:'Peace Lily',kind:'arum',count:1,radius:145,width:70,bend:-40,colors:['hsl(210,58%,10%)','hsl(212,58%,22%)','hsl(214,58%,36%)','hsl(216,58%,51%)','hsl(218,42%,71%)','hsl(220,42%,97%)']},
  {name:'Pink Calla',kind:'arum',count:1,radius:123,width:70,bend:-3,colors:['hsl(331,58%,10%)','hsl(333,58%,17%)','hsl(335,58%,26%)','hsl(337,58%,36%)','hsl(339,42%,51%)','hsl(341,42%,72%)']},
  {name:'Golden Calla',kind:'arum',count:1,radius:140,width:70,bend:34,colors:['hsl(50,58%,10%)','hsl(52,58%,17%)','hsl(54,58%,26%)','hsl(56,58%,36%)','hsl(58,42%,51%)','hsl(60,42%,72%)']},
  {name:'White Calla',kind:'arum',count:1,radius:157,width:70,bend:-60,colors:['hsl(265,58%,10%)','hsl(267,58%,22%)','hsl(269,58%,36%)','hsl(271,58%,51%)','hsl(273,42%,71%)','hsl(275,42%,97%)']},
  {name:'Crown Imperial',kind:'bell',count:6,radius:135,width:40,bend:-23,colors:['hsl(21,58%,10%)','hsl(23,58%,17%)','hsl(25,58%,26%)','hsl(27,58%,36%)','hsl(29,42%,51%)','hsl(31,42%,72%)']},
  {name:'Persian Fritillary',kind:'bell',count:6,radius:152,width:40,bend:14,colors:['hsl(276,58%,10%)','hsl(278,58%,17%)','hsl(280,58%,26%)','hsl(282,58%,36%)','hsl(284,42%,51%)','hsl(286,42%,72%)']},
  {name:'Chocolate Lily',kind:'bell',count:6,radius:130,width:40,bend:51,colors:['hsl(330,58%,10%)','hsl(332,58%,17%)','hsl(334,58%,26%)','hsl(336,58%,36%)','hsl(338,42%,51%)','hsl(340,42%,72%)']},
  {name:'Mission Bells',kind:'bell',count:6,radius:147,width:40,bend:-43,colors:['hsl(325,58%,10%)','hsl(327,58%,17%)','hsl(329,58%,26%)','hsl(331,58%,36%)','hsl(333,42%,51%)','hsl(335,42%,72%)']},
  {name:'Yellow Bells',kind:'bell',count:6,radius:125,width:40,bend:-6,colors:['hsl(52,58%,10%)','hsl(54,58%,17%)','hsl(56,58%,26%)','hsl(58,58%,36%)','hsl(60,42%,51%)','hsl(62,42%,72%)']},
  {name:'Chinese Lantern Lily',kind:'bell',count:6,radius:142,width:40,bend:31,colors:['hsl(32,58%,10%)','hsl(34,58%,17%)','hsl(36,58%,26%)','hsl(38,58%,36%)','hsl(40,42%,51%)','hsl(42,42%,72%)']},
  {name:'Chilean Bellflower',kind:'bell',count:6,radius:120,width:40,bend:-63,colors:['hsl(350,58%,10%)','hsl(352,58%,17%)','hsl(354,58%,26%)','hsl(356,58%,36%)','hsl(358,42%,51%)','hsl(360,42%,72%)']},
  {name:'Angel’s Tears',kind:'bell',count:6,radius:137,width:40,bend:-26,colors:['hsl(253,58%,10%)','hsl(255,58%,17%)','hsl(257,58%,26%)','hsl(259,58%,36%)','hsl(261,42%,51%)','hsl(263,42%,72%)']},
  {name:'Red Angel’s Trumpet',kind:'bell',count:6,radius:154,width:40,bend:11,colors:['hsl(5,58%,10%)','hsl(7,58%,17%)','hsl(9,58%,26%)','hsl(11,58%,36%)','hsl(13,42%,51%)','hsl(15,42%,72%)']},
  {name:'Himalayan Lantern',kind:'bell',count:6,radius:132,width:40,bend:48,colors:['hsl(351,58%,10%)','hsl(353,58%,17%)','hsl(355,58%,26%)','hsl(357,58%,36%)','hsl(359,42%,51%)','hsl(361,42%,72%)']},
  {name:'Canary Bellflower',kind:'bell',count:6,radius:149,width:40,bend:-46,colors:['hsl(31,58%,10%)','hsl(33,58%,17%)','hsl(35,58%,26%)','hsl(37,58%,36%)','hsl(39,42%,51%)','hsl(41,42%,72%)']},
  {name:'Sacred Lotus',kind:'lily',count:16,radius:127,width:31,bend:-9,colors:['hsl(335,58%,10%)','hsl(337,58%,17%)','hsl(339,58%,26%)','hsl(341,58%,36%)','hsl(343,42%,51%)','hsl(345,42%,72%)']},
  {name:'American Lotus',kind:'lily',count:17,radius:144,width:19,bend:28,colors:['hsl(47,58%,10%)','hsl(49,58%,17%)','hsl(51,58%,26%)','hsl(53,58%,36%)','hsl(55,42%,51%)','hsl(57,42%,72%)']},
  {name:'Blue Egyptian Lotus',kind:'lily',count:18,radius:122,width:22,bend:65,colors:['hsl(223,58%,10%)','hsl(225,58%,17%)','hsl(227,58%,26%)','hsl(229,58%,36%)','hsl(231,42%,51%)','hsl(233,42%,72%)']},
  {name:'Red Water Lily',kind:'lily',count:19,radius:139,width:25,bend:-29,colors:['hsl(350,58%,10%)','hsl(352,58%,17%)','hsl(354,58%,26%)','hsl(356,58%,36%)','hsl(358,42%,51%)','hsl(360,42%,72%)']},
  {name:'Giant Amazon Water Lily',kind:'lily',count:14,radius:156,width:28,bend:8,colors:['hsl(320,58%,10%)','hsl(322,58%,17%)','hsl(324,58%,26%)','hsl(326,58%,36%)','hsl(328,42%,51%)','hsl(330,42%,72%)']},
  {name:'Santa Cruz Water Lily',kind:'lily',count:15,radius:134,width:31,bend:45,colors:['hsl(285,58%,10%)','hsl(287,58%,17%)','hsl(289,58%,26%)','hsl(291,58%,36%)','hsl(293,42%,51%)','hsl(295,42%,72%)']},
  {name:'Night-Blooming Cereus',kind:'lily',count:16,radius:151,width:19,bend:-49,colors:['hsl(246,58%,10%)','hsl(248,58%,17%)','hsl(250,58%,26%)','hsl(252,58%,36%)','hsl(254,42%,51%)','hsl(256,42%,72%)']},
  {name:'Queen of the Night Cactus',kind:'lily',count:17,radius:129,width:22,bend:-12,colors:['hsl(250,58%,10%)','hsl(252,58%,22%)','hsl(254,58%,36%)','hsl(256,58%,51%)','hsl(258,42%,71%)','hsl(260,42%,97%)']},
  {name:'Dragon Fruit',kind:'lily',count:18,radius:146,width:25,bend:25,colors:['hsl(313,58%,10%)','hsl(315,58%,22%)','hsl(317,58%,36%)','hsl(319,58%,51%)','hsl(321,42%,71%)','hsl(323,42%,97%)']},
  {name:'Orchid Cactus',kind:'lily',count:19,radius:124,width:28,bend:62,colors:['hsl(354,58%,10%)','hsl(356,58%,22%)','hsl(358,58%,36%)','hsl(360,58%,51%)','hsl(362,42%,71%)','hsl(364,42%,97%)']},
  {name:'Sea Urchin Cactus',kind:'lily',count:14,radius:141,width:31,bend:-32,colors:['hsl(329,58%,10%)','hsl(331,58%,17%)','hsl(333,58%,26%)','hsl(335,58%,36%)','hsl(337,42%,51%)','hsl(339,42%,72%)']},
  {name:'Himalayan Blue Poppy',kind:'rose',count:5,radius:158,width:61,bend:5,colors:['hsl(209,58%,10%)','hsl(211,58%,17%)','hsl(213,58%,26%)','hsl(215,58%,36%)','hsl(217,42%,51%)','hsl(219,42%,72%)']},
  {name:'Oriental Poppy',kind:'rose',count:5,radius:136,width:66,bend:42,colors:['hsl(14,58%,10%)','hsl(16,58%,17%)','hsl(18,58%,26%)','hsl(20,58%,36%)','hsl(22,42%,51%)','hsl(24,42%,72%)']},
  {name:'Opium Poppy',kind:'rose',count:5,radius:153,width:71,bend:-52,colors:['hsl(286,58%,10%)','hsl(288,58%,17%)','hsl(290,58%,26%)','hsl(292,58%,36%)','hsl(294,42%,51%)','hsl(296,42%,72%)']},
  {name:'Horned Poppy',kind:'rose',count:5,radius:131,width:76,bend:-15,colors:['hsl(42,58%,10%)','hsl(44,58%,17%)','hsl(46,58%,26%)','hsl(48,58%,36%)','hsl(50,42%,51%)','hsl(52,42%,72%)']},
  {name:'Japanese Camellia',kind:'rose',count:5,radius:148,width:81,bend:22,colors:['hsl(346,58%,10%)','hsl(348,58%,22%)','hsl(350,58%,36%)','hsl(352,58%,51%)','hsl(354,42%,71%)','hsl(356,42%,97%)']},
  {name:'Franklin Tree',kind:'rose',count:5,radius:126,width:61,bend:59,colors:['hsl(39,58%,10%)','hsl(41,58%,17%)','hsl(43,58%,26%)','hsl(45,58%,36%)','hsl(47,42%,51%)','hsl(49,42%,72%)']},
  {name:'Silk Floss Tree',kind:'rose',count:5,radius:143,width:66,bend:-35,colors:['hsl(324,58%,10%)','hsl(326,58%,17%)','hsl(328,58%,26%)','hsl(330,58%,36%)','hsl(332,42%,51%)','hsl(334,42%,72%)']},
  {name:'Swamp Rose Mallow',kind:'rose',count:5,radius:121,width:71,bend:2,colors:['hsl(350,58%,10%)','hsl(352,58%,17%)','hsl(354,58%,26%)','hsl(356,58%,36%)','hsl(358,42%,51%)','hsl(360,42%,72%)']},
  {name:'Roselle',kind:'rose',count:5,radius:138,width:76,bend:39,colors:['hsl(11,58%,10%)','hsl(13,58%,17%)','hsl(15,58%,26%)','hsl(17,58%,36%)','hsl(19,42%,51%)','hsl(21,42%,72%)']},
  {name:'Blue Hibiscus',kind:'rose',count:5,radius:155,width:81,bend:-55,colors:['hsl(255,58%,10%)','hsl(257,58%,17%)','hsl(259,58%,26%)','hsl(261,58%,36%)','hsl(263,42%,51%)','hsl(265,42%,72%)']},
  {name:'Desert Rose',kind:'rose',count:5,radius:133,width:61,bend:-18,colors:['hsl(338,58%,10%)','hsl(340,58%,17%)','hsl(342,58%,26%)','hsl(344,58%,36%)','hsl(346,42%,51%)','hsl(348,42%,72%)']},
  {name:'King Protea',kind:'scabiosa',count:25,radius:150,width:18,bend:19,colors:['hsl(329,58%,10%)','hsl(331,58%,17%)','hsl(333,58%,26%)','hsl(335,58%,36%)','hsl(337,42%,51%)','hsl(339,42%,72%)']},
  {name:'Queen Protea',kind:'scabiosa',count:26,radius:128,width:20,bend:56,colors:['hsl(343,58%,10%)','hsl(345,58%,17%)','hsl(347,58%,26%)','hsl(349,58%,36%)','hsl(351,42%,51%)','hsl(353,42%,72%)']},
  {name:'Sugarbush',kind:'scabiosa',count:27,radius:145,width:14,bend:-38,colors:['hsl(19,58%,10%)','hsl(21,58%,17%)','hsl(23,58%,26%)','hsl(25,58%,36%)','hsl(27,42%,51%)','hsl(29,42%,72%)']},
  {name:'Orange Pincushion',kind:'scabiosa',count:28,radius:123,width:16,bend:-1,colors:['hsl(25,58%,10%)','hsl(27,58%,17%)','hsl(29,58%,26%)','hsl(31,58%,36%)','hsl(33,42%,51%)','hsl(35,42%,72%)']},
  {name:'Waratah',kind:'scabiosa',count:22,radius:140,width:18,bend:36,colors:['hsl(351,58%,10%)','hsl(353,58%,17%)','hsl(355,58%,26%)','hsl(357,58%,36%)','hsl(359,42%,51%)','hsl(361,42%,72%)']},
  {name:'Powder Puff',kind:'scabiosa',count:23,radius:157,width:20,bend:-58,colors:['hsl(322,58%,10%)','hsl(324,58%,17%)','hsl(326,58%,26%)','hsl(328,58%,36%)','hsl(330,42%,51%)','hsl(332,42%,72%)']},
  {name:'Fireball Lily',kind:'scabiosa',count:24,radius:135,width:14,bend:-21,colors:['hsl(7,58%,10%)','hsl(9,58%,17%)','hsl(11,58%,26%)','hsl(13,58%,36%)','hsl(15,42%,51%)','hsl(17,42%,72%)']},
  {name:'Globe Thistle',kind:'scabiosa',count:25,radius:152,width:16,bend:16,colors:['hsl(244,58%,10%)','hsl(246,58%,17%)','hsl(248,58%,26%)','hsl(250,58%,36%)','hsl(252,42%,51%)','hsl(254,42%,72%)']},
  {name:'Drumstick Allium',kind:'scabiosa',count:26,radius:130,width:18,bend:53,colors:['hsl(305,58%,10%)','hsl(307,58%,17%)','hsl(309,58%,26%)','hsl(311,58%,36%)','hsl(313,42%,51%)','hsl(315,42%,72%)']},
  {name:'Star of Persia',kind:'scabiosa',count:27,radius:147,width:20,bend:-41,colors:['hsl(277,58%,10%)','hsl(279,58%,17%)','hsl(281,58%,26%)','hsl(283,58%,36%)','hsl(285,42%,51%)','hsl(287,42%,72%)']},
  {name:'Tumbleweed Onion',kind:'scabiosa',count:28,radius:125,width:14,bend:-4,colors:['hsl(265,58%,10%)','hsl(267,58%,17%)','hsl(269,58%,26%)','hsl(271,58%,36%)','hsl(273,42%,51%)','hsl(275,42%,72%)']},
  {name:'Giant Carrion Flower',kind:'cosmos',count:5,radius:142,width:56,bend:33,colors:['hsl(45,58%,10%)','hsl(47,58%,17%)','hsl(49,58%,26%)','hsl(51,58%,36%)','hsl(53,42%,51%)','hsl(55,42%,72%)']},
  {name:'Starfish Flower',kind:'cosmos',count:5,radius:120,width:63,bend:-61,colors:['hsl(340,58%,10%)','hsl(342,58%,17%)','hsl(344,58%,26%)','hsl(346,58%,36%)','hsl(348,42%,51%)','hsl(350,42%,72%)']},
  {name:'Toad Cactus',kind:'cosmos',count:5,radius:137,width:70,bend:-24,colors:['hsl(33,58%,10%)','hsl(35,58%,17%)','hsl(37,58%,26%)','hsl(39,58%,36%)','hsl(41,42%,51%)','hsl(43,42%,72%)']},
  {name:'Persian Carpet Flower',kind:'cosmos',count:5,radius:154,width:42,bend:13,colors:['hsl(22,58%,10%)','hsl(24,58%,17%)','hsl(26,58%,26%)','hsl(28,58%,36%)','hsl(30,42%,51%)','hsl(32,42%,72%)']},
  {name:'Lifesaver Plant',kind:'cosmos',count:5,radius:132,width:49,bend:50,colors:['hsl(354,58%,10%)','hsl(356,58%,17%)','hsl(358,58%,26%)','hsl(360,58%,36%)','hsl(362,42%,51%)','hsl(364,42%,72%)']},
  {name:'Common Wax Flower',kind:'cosmos',count:5,radius:149,width:56,bend:-44,colors:['hsl(326,58%,10%)','hsl(328,58%,17%)','hsl(330,58%,26%)','hsl(332,58%,36%)','hsl(334,42%,51%)','hsl(336,42%,72%)']},
  {name:'Porcelain Flower',kind:'cosmos',count:5,radius:127,width:63,bend:-7,colors:['hsl(282,58%,10%)','hsl(284,58%,17%)','hsl(286,58%,26%)','hsl(288,58%,36%)','hsl(290,42%,51%)','hsl(292,42%,72%)']},
  {name:'Shooting Star Hoya',kind:'cosmos',count:5,radius:144,width:70,bend:30,colors:['hsl(44,58%,10%)','hsl(46,58%,17%)','hsl(48,58%,26%)','hsl(50,58%,36%)','hsl(52,42%,51%)','hsl(54,42%,72%)']},
  {name:'Black-Eyed Susan Vine',kind:'cosmos',count:5,radius:122,width:42,bend:-64,colors:['hsl(25,58%,10%)','hsl(27,58%,17%)','hsl(29,58%,26%)','hsl(31,58%,36%)','hsl(33,42%,51%)','hsl(35,42%,72%)']},
  {name:'Blue Sky Vine',kind:'cosmos',count:5,radius:139,width:49,bend:-27,colors:['hsl(249,58%,10%)','hsl(251,58%,17%)','hsl(253,58%,26%)','hsl(255,58%,36%)','hsl(257,42%,51%)','hsl(259,42%,72%)']},
  {name:'Moonflower',kind:'cosmos',count:5,radius:156,width:56,bend:10,colors:['hsl(234,58%,10%)','hsl(236,58%,22%)','hsl(238,58%,36%)','hsl(240,58%,51%)','hsl(242,42%,71%)','hsl(244,42%,97%)']},
  {name:'Corpse Flower',kind:'arum',count:1,radius:184,width:111,bend:43,colors:['#170f1a','#30202d','#573145','#813e4d','#b26060','#d08b72']},
  {name:'Doll’s Eyes',kind:'cosmos',count:5,radius:132,width:80,bend:-17,colors:['#25152b','#47253d','#703456','#a24d68','#d18291','#eee0e4']},
  {name:'Jade Vine',kind:'bell',count:8,radius:128,width:45,bend:-49,colors:['#102b2a','#15534e','#22796e','#3c9a86','#83b9a2','#d3d69f']},
  {name:'Monkey Face Orchid',kind:'rose',count:5,radius:137,width:59,bend:38,colors:['#301522','#5b2435','#85314a','#ad5160','#d1827d','#efd0ac']},
  {name:'Swan Orchid',kind:'rose',count:6,radius:143,width:63,bend:4,colors:['#26162d','#503147','#80526a','#b17b8d','#d6a9af','#f0d5c5']},
  {name:'Bucket Orchid',kind:'scabiosa',count:18,radius:121,width:23,bend:52,colors:['#291527','#58253d','#873651','#b45463','#dc8c81','#f2cab0']},
  {name:'Bleeding Heart Vine',kind:'heart',count:3,radius:105,width:44,bend:-66,colors:['#24132c','#502042','#823151','#b84761','#e27b88','#f5c2b0']},
  {name:'Parrot’s Beak',kind:'bell',count:4,radius:129,width:34,bend:28,colors:['#3b101e','#8b172c','#d12b37','#ef583e','#f49c48','#ffe09c']},
  {name:'Dancing Ladies Ginger',kind:'bell',count:8,radius:108,width:31,bend:-3,colors:['#322017','#724024','#a96326','#d3953e','#e6c36d','#f5ebbd']},
  {name:'Lobster Claw',kind:'arum',count:1,radius:119,width:70,bend:31,colors:['#371018','#801727','#bf2d36','#e94c43','#f18a53','#f6c476']},
  {name:'Poinsettia',kind:'rose',count:7,radius:147,width:51,bend:-25,colors:['#321018','#681521','#a5202d','#d7353b','#eb7567','#f5c495']},
  {name:'Chocolate Soldier',kind:'rose',count:5,radius:125,width:68,bend:57,colors:['#29131c','#54212a','#813139','#ac4846','#d48169','#edd0a3']},
  {name:'Black Bat-Faced Cuphea',kind:'bat',count:2,radius:120,width:62,bend:17,colors:['#27152a','#4b2451','#7b3874','#aa506b','#d45f59','#ebaa72']},
  {name:'Rafflesia',kind:'arum',count:1,radius:177,width:104,bend:-51,colors:['#29120e','#62221b','#a63728','#d85638','#e89458','#efd18a']},
  {name:'Starfish Cactus',kind:'scabiosa',count:5,radius:139,width:27,bend:61,colors:['#201424','#4b2142','#7c3564','#ab4a7e','#d87ba4','#f0c3d1']},
  {name:'Monkey Cups',kind:'bell',count:7,radius:116,width:35,bend:-30,colors:['#23152b','#4e254a','#783668','#a94b77','#d47a91','#edb9aa']},
  {name:'Queen’s Wreath',kind:'scabiosa',count:20,radius:135,width:19,bend:22,colors:['#1d2028','#383d4f','#565a78','#80759a','#aaa0bb','#d5c5cf']},
  {name:'Black Bat Orchid',kind:'bat',count:2,radius:162,width:76,bend:-46,colors:['#110f19','#241a2b','#392642','#573551','#814764','#b17687']},
  {name:'Parrot Flower',kind:'bell',count:5,radius:142,width:42,bend:8,colors:['#1e2921','#3d633d','#66874c','#9bad55','#d6c15d','#f0e4a1']},
  {name:'Ghost Orchid',kind:'lily',count:6,radius:149,width:38,bend:-9,colors:['#25222c','#4a4654','#777383','#aaa9b4','#d4d5d8','#f5f1e7']}
]
type Species=typeof catalog[number]
const pearl=['#33232e','#483142','#684b59','#876776','#a98b92','#d1b7b5']

// Each leaf is a curved blade or a group of leaflets on a common petiole.
const foliage:Record<string,[number,number,number,number,string[]]>={
  cosmos:[8,102,5,.53,['#152624','#213935','#36574c','#4f7962','#75997b','#abc49a']],
  heart:[6,92,19,.42,['#152421','#243934','#405d4d','#637f62','#8eac85','#acbd93']],
  rose:[6,85,15,.35,['#142021','#273632','#394841','#586c53','#889570','#aba984']],
  scabiosa:[8,131,23,.59,['#182122','#273237','#3a5054','#516965','#798d73','#a2b89d']],
  lily:[10,150,12,.44,jade],
  bat:[6,149,36,.25,['#101c1d','#1d302e','#2a4945','#3e615c','#668675','#95aa85']],
  bell:[9,118,6,.31,['#182024','#27383c','#425558','#607872','#839a91','#a7b2a5']],
  arum:[6,142,36,.3,['#14211d','#23382c','#354e3c','#526a50','#778d69','#96ae81']]
}
function leaves(m:Model,plant:Species,stem:(u:number)=>Point,t:number,seed:number,extension:number){
  const kind=plant.kind
  const species=catalog.indexOf(plant)
  const aquatic=species>=56&&species<=61
  const succulent=(species>=62&&species<=66)||(species>=89&&species<=93)
  const broad=species===9||species===10||(species>=23&&species<=28)||species>=94
  const bare=species===12||species===13||species===20||species===37||species===38||species===84
  if(bare)return
  const [count,length,width,height,palette]=aquatic?[4,142,76,.11,jade] as const:
    succulent?[6,96,18,.22,jade] as const:broad?[8,114,36,.55,jade] as const:foliage[kind]
  const mirror=noise(seed+19)>.5?1:-1
  for(let i=0;i<count;i++){
    if(i!==5 && (i%3===1 || noise(seed+i*107)<.12))continue
    m.part=-1-i
    const r=seed+i*83
    const start=1.12+i*.21+.22*noise(r+9)
    const q=ease(t,start,start+1.25+.45*noise(r))
    if(!q)continue
    const side=(i%2?1:-1)*mirror
    const attach=i===5?.266:.018+height*i/count
    const [x,y,z]=stem(attach)
    m.offset=extension*(1-attach)
    const L=Math.min(length,Math.max(60,157-side*x))*q*(.75+noise(r)*.42)*(1-.2*clamp(extension/200))
    const az=(noise(r+4)-.5)*1.72,tilt=.21+.84*noise(r+7)+.68*(1-q)**2
    const rise=(.65+.7*noise(r+14))*(kind==='bell'?.52:kind==='bat'?.14:.27)
    const center=(u:number):Point=>[x+side*L*u*Math.cos(az)*(.42+.58*q),y-L*(tilt*u+rise*Math.sin(pi*u)),z+L*u*Math.sin(az)]
    const compound=!broad&&!succulent&&['rose','heart','cosmos'].includes(kind)
    const n=compound?7:1
    for(let b=0;b<n;b++){
      const mid=b===0,sign=b%2?1:-1
      const fan=kind==='rose'||kind==='heart'
      const start=mid?0:fan?.65:.16+Math.floor((b-1)/2)*.22
      const a=fan?sign*Math.ceil(b/2)*(kind==='heart'?.47:.34):sign*.91
      const [bx,by,bz]=center(start)
      const len=L*(fan?.74:.43)*(1-.045*b)
      const samples=mid?84:40
      for(let j=0;j<=samples;j++){
        const u=j/samples
        const [px,py,pz]=mid?center(u):[bx+side*len*u*Math.cos(a+tilt*.6),by-len*(Math.sin(a+tilt*.6)*u+.19*Math.sin(pi*u)),bz+9*Math.sin(u*pi)]
        const v=mid&&compound?clamp((u-.56)/.44):u
        let profile=Math.sin(pi*v)**.76
        if(kind==='heart')profile=Math.sin(pi*v**1.45)**.57*(.81+.18*Math.cos(17*v))
        if(kind==='rose')profile*=.94+.06*Math.cos(53*v)
        if(kind==='scabiosa')profile*=.62+.38*Math.cos(9*pi*v)
        if(kind==='arum')profile=Math.sin(pi*v**.55)**1.5
        if(kind==='bat')profile=Math.sin(pi*v)**.64
        if(aquatic)profile=Math.sin(pi*v)**.48
        if(succulent)profile=Math.sin(pi*v)**.24*(.94+.06*Math.cos(42*v))
        if(broad)profile=Math.sin(pi*v**.78)**.66
        const rad=(mid&&compound&&kind==='cosmos'?2:width)*profile*q*q*(.8+.36*noise(r+b+23))
        const steps=Math.ceil(rad/1.6)
        for(let k=-steps;k<=steps;k++){
          const f=k/(steps||1),w=f*rad
          const vein=Math.cos(54*v-9*Math.abs(f))
          const lum=k===0?.74:.23+.14*v+.1*f+vein*.1+.17*noise(k+j*31)
          const lobe=kind==='arum'?Math.abs(f)**3*L*.32*(1-v)**3:0
          const tangent=mid?clamp(tilt+rise*pi*Math.cos(pi*u),-.75,.81):Math.sin(a+tilt*.6)
          m.add(px+side*(w*tangent-lobe),Math.min(Math.max(540,y),py+w*.76+lobe*.56),pz+Math.abs(w)*.43+vein*.8,palette,lum,':;+*#/',mid&&i===5&&k===0?.56+.44*u:undefined)
        }
      }
    }
  }
}

function exotic(m:Model,plant:Species,q:number,seed:number){
  const colors=plant.colors
  const size=.78+noise(seed+6)*.31
  const fullness=.84+.28*noise(seed+46)
  const tilt=(noise(seed+33)-.5)*.55+.24*Math.sin(pi*q)
  const hanging=plant.kind==='bell'
  const spread=plant.kind==='bat'?ease(q,.23,.93):hanging?ease(q,.38,1):ease(q,.27,.95)
  const add=(x:number,y:number,z:number,l:number,palette=colors)=>{
    m.part=x<0?1:2
    x*=fullness*(.21+.79*spread)
    const s=q*size
    m.add(s*(x*Math.cos(tilt)-y*Math.sin(tilt)),(hanging?76:183)+s*(x*Math.sin(tilt)+y*Math.cos(tilt)),z*q+13,palette,l,':;+*#%@')
  }
  if(hanging){
    for(let i=0;i<145;i++){
      const u=i/144
      for(let j=0;j<240;j++){
        const a=j/240*2*pi
        const rad=(plant.radius*.66)*Math.sin(u*pi*(.69+(plant.radius-94)*.001))**.57*(1+.073*Math.cos(6*a))*(1-.7*(1-q)*u)
        const checker=plant.name==='Snake’s Head Fritillary'?(Math.floor(u*13)+Math.floor(j/8))%2:.45+.4*Math.cos(6*a+u*plant.bend*.05)
        add(rad*Math.cos(a),u*(191+17*Math.sin(6*a)),rad*Math.sin(a),
          .16+.15*u+.35*checker+.12*Math.sin(6*a)+noise(i+j)*.14)
      }
    }
    for(let k=-2;k<=2;k++)for(let i=0;i<51;i++)add(k*12,160+i,15,.75,brass)
  }else if(plant.kind==='arum'){
    for(let i=0;i<Math.max(1,Math.ceil(200*q));i++){
      const u=i/199
      for(let j=-75;j<=75;j+=q<.4?3:1){
        const v=j/75
        const width=(29+81*u)*Math.sin(pi*u)**.49
        add(41*u*u+v*width,110-262*u+36*v*v*Math.sin(pi*u),60*v*v-35+59*(1-u)**5,
          .18+.16*u+.29*Math.abs(v)**3+.1*Math.sin(29*v+u*4)+(Math.abs(v)>.96?.23:0))
      }
    }
    for(let i=0;i<134;i++)for(let j=-9;j<=9;j++)
      add(j+i*.085,68-i,14+Math.sqrt(81-j*j),.35+.4*noise(i+j*12),brass)
  }else{
    for(const sign of [-1,1]){
      for(let i=0;i<=Math.ceil(103*q);i++){
        const u=i/103
        for(let j=-43;j<=43;j++){
          const v=j/43
          const r=Math.sin(pi*u)**.67
          add(sign*(156*u+21*v*r),-99*u+v*64*r+21*Math.sin(6*u),17*r+v*v*21,
            .22+.27*u+.16*Math.sin(v*16+u)+.22*Math.abs(v))
          add(sign*(76*u+28*v*r),-136*u-12*v*r,-20*r,.28+.24*u+.16*Math.cos(15*v))
        }
      }
      for(let j=0;j<9;j++)for(let i=0;i<Math.ceil(116*q);i++){
        const u=i/115*ease(q,.36+j*.033,1)
        add(sign*(u*(42+14*j)+26*Math.sin(pi*u*1.5+j)*u),u*(106+noise(seed+j)*110)-40*Math.sin(pi*u)*j/8,29,.51+.22*Math.cos(u*5+j))
      }
    }
    for(let j=0;j<19;j++)for(let i=0;i<Math.ceil(92*q);i++){
      const r=Math.sqrt(i/92)*11
      add(43*Math.cos(2.4*j)*Math.sqrt(j/19)+r*Math.cos(i*2.4),12+26*Math.sin(2.4*j)+r*Math.sin(i*2.4),53+r,.26+r*.053)
    }
  }
}


function pendant(m:Model,colors:string[],q:number,seed:number){
  const fullness=.82+.32*noise(seed+71)
  const tilt=(noise(seed+24)-.5)*.32
  for(let i=0;i<=145;i++){
    const u=i/145,half=104*fullness*q*(.25+.75*ease(q,.15,.84))*(1-u**1.52)**.86
    for(const side of [-1,1]){
      m.part=side===1?1:2
      for(let j=0;j<=78;j++){
        const v=j/78
        const x=side*(half*v+q*33*Math.max(0,1-u*4)**2*(1-v))
        const y=76+q*(195*u+52*(v-.51)**2+22*(1-v)**5)
        const z=12+q*54*Math.sin(Math.PI*(v*.73+.13))*Math.sin(pi*u**.71)
        m.add(x+tilt*(y-76),y,z,colors,.24+.42*(1-u)+.09*Math.sin(v*24)+.13*noise(i+j)+(j===78?.22:0))
      }
    }
    m.part=0
    const drop=ease(q,.46,.98)
    for(let k=-10;k<=10&&drop>0;k++){
      const x=k*1.8*Math.sin(pi*u)**.75*q
      m.add(x*drop+tilt*q*(190+75*u*drop),76+q*(190+75*u*drop),24+q*(21-1.4*Math.abs(k)),pearl,.41+.39*u+.14*noise(i+k))
    }
  }
}

// A curved side shoot ends in a closed bud or a partly opened flower.
function shoot(m:Model,plant:Species,stem:(u:number)=>Point,t:number,seed:number,
  extension:number,branch:number,side:number,open:boolean){
  const k=seed+branch*101
  const start=1.98+branch*.49+.18*noise(k)
  const growth=ease(t,start,start+2.25)
  if(!growth)return
  const hanging=plant.kind==='heart'||plant.kind==='bell'
  const attach=.34+branch*.111+.045*noise(k+5)
  const [ax,ay,az]=stem(attach)
  const x=side*(branch===2?84:(open?106:127)+noise(k+1)*26)
  const y=branch===2?128+noise(k)*44:(open?250:216)+noise(k+2)*72
  const z=28+noise(k+4)*44
  const arch=hanging?86:21+noise(k+8)*24
  const offset=extension*(1-attach)
  m.part=-20-branch
  const steps=Math.ceil((Math.abs(x-ax)+Math.abs(y-ay)+offset*.7)/1.8)
  for(let j=0;j<=steps*growth;j++){
    const u=j/steps
    const px=ax+(x-ax)*u+side*30*Math.sin(u*pi)
    const py=ay+(y-ay)*u-arch*Math.sin(u*pi)
    m.offset=offset*(1-u*.72)
    for(let v=-2;v<=2;v++){
      m.add(px+v*(1.2-.5*u),py,az+(z-az)*u-Math.abs(v),jade,.52-.13*v,'|:|/#')
    }
  }
  const size=ease(t,start+2.25,start+3.2)
  if(!size)return
  m.offset=offset*.28
  const spread=open?ease(t,start+3.1,7.98):0
  const direction=hanging?1:-1
  const lean=side*(.12+.26*noise(k+18))
  const length=(45+noise(k+16)*25)*size
  const width=(16+noise(k+29)*10)*size
  const segments=plant.kind==='arum'?1:Math.min(9,plant.count)
  for(let j=0;j<=42;j++){
    const u=j/42
    const envelope=Math.sin(pi*u)**.68
    for(let i=0;i<75;i++){
      const angle=2*pi*i/75
      const ridge=Math.cos(segments*angle+u*2)
      const radial=width*envelope*(1+.09*ridge)+spread*u*u*(35+12*ridge)
      const height=length*u*(1-.48*spread)+spread*ridge*11*u
      const dx=radial*Math.cos(angle)
      const green=u<.19+.12*ridge
      const light=.39+.18*ridge+.17*Math.sin(angle)+.19*u
      m.add(x+dx*Math.cos(lean)+height*Math.sin(lean),
        y+direction*(height*Math.cos(lean)-dx*Math.sin(lean)),
        z+radial*Math.sin(angle),green?jade:plant.colors,light,':;+*#%')
    }
  }
}

export function grow(index:number,t:number,seed:number,extension=0,variant=0){
  const m=new Model(),plant=catalog[index],heart=plant.kind==='heart'||plant.kind==='bell'
  const branchCount=[0,1,2,3,5,6,9,10,11,29,30,31,32,67,68,69,70,71,72,74,75,76,77,97,98,99].includes(index)?[2,0,1,3,1,2,0][variant%7]:0
  const arch=(noise(seed+2)-.5)*123, ripple=(noise(seed+5)-.5)*72
  const h=ease(t,.08,3.04)
  const reach=28*Math.sin(pi*h)*Math.sin(8*h+seed)
  const stem=(u:number):Point=>{
    const sweep=reach*u*u
    if(heart)return [sweep+(-201+arch*.58)*Math.sin(u*pi)*u,550-474*u+123*Math.sin(2*pi*u)*u,12*Math.sin(pi*u)]
    return [sweep+Math.sin(pi*u)*(plant.bend*.55+arch*.69+ripple*Math.cos(pi*u)),550-367*u,16*Math.sin(2*pi*u)]
  }
  m.offset=extension
  m.add(0,550,0,jade,.4)
  const seedSize=1-ease(t,.6,2)
  for(let j=0;j<95&&seedSize;j++){
    const r=11*Math.sqrt(j/95)*seedSize
    m.add(r*Math.cos(2.4*j),546+r*.68*Math.sin(2.4*j),4,brass,.38+noise(j)*.5)
  }
  const steps=390+Math.ceil(extension/1.7)
  for(let j=0;j<=steps*h;j++){
    const [x,y,z]=stem(j/steps)
    m.offset=extension*(1-j/steps)
    for(let k=-3;k<=3;k++)m.add(x+k*1.4,y,z+3-Math.abs(k),jade,.64-k*.092,'|:|/#',k===0&&j/steps<=.266?j/steps/.266*.56:undefined)
  }
  // A pair of curled tips grows with the stem, then unfolds into the bud.
  const tip=ease(t,.12,1.1)*(1-ease(t,3.04,3.82))
  if(tip>0){
    const [x,y,z]=stem(h)
    m.offset=extension*(1-h)
    for(const side of [-1,1])for(let j=0;j<32;j++){
      const u=j/31,spread=tip*Math.sin(pi*u)*4
      const arc=tip*(side===1?26:19)
      for(let k=-3;k<=3;k++)
        m.add(x+side*arc*u*u*.6+k*spread/3,y-arc*Math.sin(u*1.9),z+3,jade,.48+.4*u,':+*#')
    }
  }
  leaves(m,plant,stem,t,seed,extension)
  const firstSide=noise(seed+81)<.5?-1:1
  for(let i=0;i<branchCount;i++){
    shoot(m,plant,stem,t,seed,extension,i,i%2?-firstSide:firstSide,i===0&&branchCount>=2)
  }
  m.part=0
  m.offset=0
  if(t>3.04){
    const phase=clamp((t-3.04)/4.96)
    const opening=ease(phase,0,1)
    if(index===1)pendant(m,plant.colors,opening*(.81+noise(seed+3)*.26),seed)
    else if(index>=5&&index<=7)exotic(m,plant,opening,seed)
    else botanical(m,index,phase,seed)
  }
  return m
}

// Each species has its own composition. Coordinates are relative to the receptacle.
function botanical(m:Model,index:number,q:number,seed:number){
  const C=catalog[index].colors,W=['#514453','#938894','#cdc6c1','#fff8eb'],Y=['#703b19','#cc761f','#ffc844','#fff2a5']
  const R=['#370c18','#8d1023','#e12d32','#ff7550'],D=['#110c18','#281328','#4f203c','#983b55']
  const V=['#211535','#563394','#9876db','#dac6ff'],P=['#502139','#ac4766','#ed8da4','#ffe4e4']
  const B=['#102341','#225687','#47a1cf','#b4e2f4'],G=jade,O=['#671f13','#c44116','#ff8322','#ffca63']
  const tau=2*pi,cos=Math.cos,sin=Math.sin
  const size=.91+.09*noise(seed+41),origin=index>=45&&index<=55?76:183
  const scale=size*ease(q,0,.66)
  const depth=ease(q,0,.76)
  let phase=q,localSize=1
  let x=0,y=0,z=0
  function dot(a:number,b:number,h:number,p:string[],l=.7){
    const radius=Math.hypot(a,h)
    if(radius>132){a*=132/radius;h*=132/radius}
    m.add((x+a*localSize)*scale,origin+(y+b*localSize)*scale,14+(z+h*localSize)*depth,p,l,':;+*#%@')
  }
  function line(a:number,b:number,h:number,p:string[],curve=0){
    const n=Math.ceil(Math.hypot(a,b,h))
    for(let j=0;j<=n;j++){
      const u=j/(n||1)
      dot(a*u+curve*sin(pi*u),b*u,h*u,p,.42+.48*u)
    }
  }
  function disk(r:number,p:string[],h=44,ratio=1){
    const opening=ease(phase,.28,.94)
    r*=opening
    h*=opening
    for(let i=0;i<r*r*1.6;i++){
      const a=i*2.4,d=Math.sqrt(i/1.6)
      dot(d*cos(a),ratio*d*sin(a),h+5*(1-d/r),p,.38+.57*noise(i))
    }
  }
  function ring(n:number,r:number,w:number,p:string[],angle=-pi/2,curve=0,pattern='',h=0){
    for(let i=0;i<n;i++){
      m.part=1+i
      const spiral=index===11||index===71
      const layer=clamp(h/88)
      const delay=.09+layer*.32+.16*((i*.381966+noise(seed))%1)
      const unfurl=ease(phase,delay,.8+.2*delay/.57)
      const a=angle+tau*i/n+(spiral?1.2:.28)*(1-unfurl)
      const L=r*(.96+.08*noise(seed+i)),steps=Math.ceil(L*(.35+.65*unfurl)/1.7)
      const closed=1-unfurl
      for(let j=0;j<=steps;j++){
        const u=j/steps,point=pattern.includes('star')
        const width=w*(.13+.87*unfurl)*(point?(1-u)**.85:sin(pi*u**1.3)**(pattern.includes('round')?.38:.75))
        const reach=L*u*(.12+.88*unfurl)+closed*L*.09*sin(pi*u)-(curve<0?-curve*u**4*unfurl:0)
        const samples=Math.ceil(width/1.65)
        for(let k=-samples;k<=samples;k++){
          const v=k/(samples||1),lateral=v*width+sin(pi*u)*curve*.19*unfurl
          const d=reach+(pattern.includes('frill')?sin(v*17+u*3)*6*u*unfurl:0)
          let ink=p
          if(pattern.includes('spot')&&u<.77&&noise(Math.floor(u*23)+71*Math.floor(v*8)+i)>.9)ink=D
          if(pattern.includes('stripe')&&sin(u*67+v*v*6)>.68)ink=D
          if(pattern.includes('eye')&&u<.35)ink=D
          if(pattern.includes('gold')&&Math.abs(v)<.16)ink=Y
          if(pattern.includes('flame')&&u<.34)ink=Y
          if(pattern.includes('pale')&&u<.43)ink=W
          dot(cos(a)*d-sin(a)*lateral,sin(a)*d+cos(a)*lateral-closed*L*u*.61,
            (h+curve*u*u)*unfurl+width*v*v*.27+closed*L*u*.39,ink,
            .32+.43*u+.13*cos(v*10)+.09*sin(22*u+i)+.1*Math.abs(v))
        }
      }
    }
    m.part=0
  }
  function rays(n:number,r:number,p:string[],curl=0,tip=Y,h=58){
    for(let i=0;i<n;i++){
      const extension=ease(phase,(n>100?.08:.32)+.16*noise(i),.98)
      if(!extension)continue
      const a=tau*i/n,d=r*(.82+.18*noise(seed+i))*extension
      for(let j=0;j<=d;j++){
        const u=j/d,b=a+curl*u*u
        dot(j*cos(b),j*sin(b),h*u*extension,p,.69+.23*sin(u*25))
      }
      for(let k=-3;k<=3;k++)dot(d*cos(a+curl)+k*extension,d*sin(a+curl),h*extension+2,tip,.88)
    }
  }
  function cluster(n:number,r:number,draw:(i:number)=>void,ratio=1){
    const base:[number,number,number]=[x,y,z]
    const parent=phase,parentSize=localSize
    for(let i=0;i<n;i++){
      const a=i*2.4,d=r*Math.sqrt((n-i)/n)
      const order=index===86?(1-sin(a)*d/r)/2:index>=94?1-d/r:i/n
      phase=clamp((parent-order*.33)/(1-order*.33))
      if(!phase)continue
      const stalk=ease(phase,0,.58),height=20+(1-d/r)*60
      const dx=d*cos(a)*stalk,dy=d*sin(a)*ratio*stalk
      line(dx,dy,height*stalk,G)
      x+=dx*parentSize;y+=dy*parentSize;z+=height*stalk*parentSize
      localSize=parentSize*ease(phase,.09,.75)
      draw(i)
      localSize=parentSize
      ;[x,y,z]=base
    }
    phase=parent
  }
  function crown(n:number,r:number,p:string[],band:string[],wave:number){
    const spread=ease(phase,.38,.96)
    for(let i=0;i<n;i++)for(let j=17;j<17+(r-17)*spread;j++){
      const u=j/r,a=i*tau/n+wave*sin(17*u)*.035
      dot(j*cos(a),j*sin(a),43+13*sin(pi*u),u<.45||u>.74?p:band,.84)
    }
    disk(22,G,65);rays(5,30,G,0,Y,78);rays(3,15,G,.5,G,90)
  }
  function bell(length:number,width:number,p:string[],flare:number,lobes:number,pattern='',tilt=0){
    const fall=ease(phase,0,.72),mouth=ease(phase,.4,1)
    if(!fall)return
    for(let j=0;j<=length;j+=1.6)for(let i=0;i<180;i+=phase<.48?3:1){
      const a=tau*i/180,u=j/length,f=cos(a*lobes)
      const r=width*(sin(u*pi*(.99-.34*mouth))**.55+flare*u**4*mouth)*(1+.055*f)*(.34+.66*fall)
      const b=j*fall+u**5*f*(pattern==='trumpet'?20:7)*mouth
      let ink=p
      if(pattern==='mosaic'&&(Math.floor(u*11)+Math.floor(i/8))%2)ink=G
      if(pattern==='trumpet'&&u<.52)ink=Y
      if(pattern==='vein'&&f>.88)ink=D
      dot(r*cos(a)+tilt*b,b,r*sin(a),ink,.49+.2*sin(a)+.14*f+.1*u)
    }
  }
  function spathe(height:number,width:number,p:string[],spike:number,ink:string[],bend:number,fold:number){
    const open=ease(q,.22,.96),rise=ease(q,.18,.84)
    for(let j=0;j<=Math.ceil(210*q);j++){
      const u=j/210,r=width*sin(pi*u)**.72
      for(let i=-80;i<=80;i+=q<.36?4:1){
        const v=i/80
        const roll=v*(1-open)*pi
        dot(r*(v*open+.22*sin(roll))+bend*u*u*open,85-height*u+fold*v*v*sin(pi*u)*open,r*(v*v*.56*open+.46*(1-cos(roll)))-15,
          index===36&&noise(Math.floor(j/6)+Math.floor(i/6)*79)>.79?D:p,.47+.23*u+.12*cos(19*v)+.18*v)
      }
    }
    for(let j=0;j<spike*rise;j++){
      const u=j/spike
      for(let k=-11;k<=11;k++)dot(k*(1-.58*u)+(index===40?21*sin(12*u):-bend*.45*u),72-j,48+cos(k*.12)*9,ink,.65+.17*sin(k+j))
    }
  }
  function tier(count:number,r:number,w:number,ink:string[],level:number){
    ring(count,r,w,ink,level*.63,12+level*8,'',level*16)
  }
  function spray(n:number,r:number,p:string[],small:number){
    cluster(n,r,()=>ring(6,small,small*.27,p,0,3,'star'))
  }
  switch(index){
    case 0:ring(8,139,54,C,0,9,'round frill');disk(27,D);disk(17,brass,52);break
    case 2:ring(5,139,84,W,0,23,'round');rays(62,48,Y,.21);disk(16,G,70);break
    case 3:ring(28,137,19,C,0,12,'frill');cluster(65,83,()=>{ring(5,17,7,D);disk(3,W)});break
    case 4:ring(6,156,43,C,0,-16,'spot');rays(6,63,D,.13,O);break
    case 8:y=78;for(let j=0;j<207;j++)for(let k=0;k<270;k++){
      const u=j/207,a=tau*k/270,open=ease(q,.24+.12*cos(3*a),1)
      const r=98*sin(u*(3.12-.96*open))**.54*(.51+.49*open)
      dot(r*cos(a),-j+19*cos(6*a)*u**5*open,r*sin(a),C,.45+.24*sin(a)+.14*cos(6*a)+.09*u)
    }break
    case 9:ring(5,134,87,C,.32,31,'round frill');disk(28,P);rays(37,22,Y,.2,W,75);break
    case 10:ring(5,139,91,C,.3,19,'round');disk(17,D);disk(6,V,53);break
    case 11:for(let i=0;i<5;i++)ring(8-i,137-i*23,60-i*8,C,i*.75,23+i*4,'round',i*22);break
    case 12:cluster(6,66,()=>{ring(6,77,8,R,0,-24,'frill');rays(6,103,R,.74,Y)});break
    case 13:cluster(5,54,()=>{ring(6,90,17,Y,1,-29,'frill');rays(6,98,Y,.38,O)});break
    case 14:cluster(7,72,()=>{ring(6,64,11,R,.4,-13,'frill');rays(6,55,P,.15,Y)});break
    case 15:ring(6,161,23,R,.24,55,'flame frill');rays(6,128,G,.4,O);break
    case 16:ring(6,172,39,O,.4,-58,'spot');rays(6,83,O,.16,D);break
    case 17:cluster(3,70,()=>{ring(6,108,26,P,0,-47,'spot');rays(6,60,P,.4,O)},.86);break
    case 18:ring(6,154,49,W,0,-11,'gold spot');rays(6,71,G,0,O);break
    case 19:ring(6,179,31,O,.1,-65,'flame spot');rays(6,94,G,.4,D);break
    case 20:cluster(4,55,()=>{ring(6,85,22,R,1,25);rays(6,36,P)});break
    case 21:ring(3,153,28,R,-pi/2,16);y=17;ring(3,103,39,R,pi/2,-22);line(0,98,68,Y);break
    case 22:cluster(5,69,()=>{ring(6,72,27,R,0,22,'round');disk(8,Y)});break
    case 23:ring(10,142,34,W);crown(92,95,V,W,1);break
    case 24:ring(10,151,30,R,.18,-10);crown(65,55,W,D,0);break
    case 25:ring(10,124,34,W,0,-9);crown(120,120,V,W,2);break
    case 26:ring(10,150,31,D,.1,-27);crown(78,104,V,W,1.6);break
    case 27:ring(10,146,43,P,0,7,'round');crown(105,115,D,W,2.4);break
    case 28:ring(10,135,32,G,0,-16);crown(86,108,W,V,1.3);break
    case 29:rays(37,150,G,.37,G,6);ring(8,106,39,B,.2,9);rays(20,54,D,.4);disk(22,G,68);break
    case 30:ring(36,135,15,P,0,12,'frill');spray(46,58,W,13);break
    case 31:ring(25,146,11,B,0,7,'frill');rays(80,68,V,.23,D);disk(24,D,63);break
    case 32:ring(31,125,17,V,0,15,'frill');tier(23,89,13,V,1);rays(78,51,W,.23,V);break
    case 33:cluster(14,108,()=>spray(9,23,B,9),.72);break
    case 34:spathe(220,77,D,165,D,45,48);break
    case 35:spathe(214,119,D,225,D,-54,68);break
    case 36:spathe(209,74,Y,212,D,82,38);break
    case 37:spathe(173,151,D,232,Y,4,-37);break
    case 38:spathe(201,89,C,234,D,-36,62);break
    case 39:ring(1,175,110,R,-pi/2,5,'round');spathe(192,119,R,139,Y,35,-77);break
    case 40:spathe(213,92,O,137,O,-64,-12);break
    case 41:spathe(235,67,W,143,W,55,21);break
    case 42:spathe(229,74,P,119,Y,-39,89);break
    case 43:spathe(211,97,Y,136,Y,50,72);break
    case 44:spathe(242,110,W,151,Y,-55,93);break
    case 45:
      ring(10,88,14,G,0,-9)
      for(let i=-2;i<=2;i++){
        phase=ease(q,.07*Math.abs(i),1)
        x=z=0
        const stem=47*i*ease(phase,0,.46)
        line(stem,0,32-12*Math.abs(i),G)
        x=stem;z=32-12*Math.abs(i)
        bell(111,35,O,.18,6,'',i*.12)
      }
      break
    case 46:
      line(0,180*ease(q,0,.45),0,G)
      for(let i=0;i<13;i++){
        if(i*15>180*ease(q,0,.45))break
        phase=ease(q,.06+(12-i)*.032,1)
        x=0;y=i*15
        const stem=(i%2?42:-42)*ease(phase,0,.45)
        line(stem,0,0,G);x=stem
        bell(36+i,15+i*.8,D,.01,6,'',Math.sign(x)*.24)
      }
      break
    case 47:cluster(3,42,()=>bell(117,53,C,.15,6,'mosaic'),.5);break
    case 48:bell(144,72,D,.36,6,'mosaic',.24);break
    case 49:bell(121,53,Y,.31,6,'',-.24);break
    case 50:bell(151,86,O,-.43,6);break
    case 51:bell(212,66,R,.31,6,'vein',.21);break
    case 52:bell(225,52,W,1.37,5,'',-.19);break
    case 53:bell(206,46,R,.72,5,'trumpet',.22);break
    case 54:
      for(let i=-2;i<=2;i++){
        phase=ease(q,.08*(i+2),1)
        const stalk=ease(phase,0,.48)
        x=y=0;line(53*i*stalk,(36-i*i*6)*stalk,0,G)
        x=53*i*stalk;y=(36-i*i*6)*stalk
        bell(97,19,R,-.12,5,'vein',i*.09)
      }
      break
    case 55:bell(154,77,O,.52,6,'vein');break
    case 56:tier(12,156,42,P,0);tier(9,117,43,P,1);tier(7,81,32,W,2);rays(60,48,Y,0,Y,78);disk(29,Y,87);break
    case 57:tier(15,143,37,Y,0);tier(12,103,32,Y,1);rays(80,57,Y,.2,W);disk(31,G,73);break
    case 58:tier(16,153,24,B,0);tier(14,114,22,B,1);tier(11,78,17,W,2);rays(54,61,Y,.1);break
    case 59:tier(18,148,29,D,0);tier(15,109,27,R,1);tier(12,73,19,P,2);disk(32,R,74);break
    case 60:for(let i=0;i<5;i++)tier(22-i*2,158-23*i,31-i*3,W,i);disk(31,P,110);break
    case 61:tier(23,147,27,P,0);tier(21,122,22,W,1);tier(18,89,18,W,2);rays(68,65,P,.4,W,78);break
    case 62:ring(17,164,8,brass);tier(12,128,32,W,1);tier(11,98,26,W,2);rays(86,57,W,.18,Y,82);break
    case 63:ring(27,162,9,Y);tier(17,123,21,W,1);tier(13,91,23,W,2);rays(93,69,Y,.22,W,89);break
    case 64:ring(16,159,17,G);tier(15,136,27,W,1);tier(14,108,24,W,2);rays(110,72,Y,.23,W,83);disk(16,G,98);break
    case 65:ring(13,150,22,R,.24,-12);tier(9,116,38,R,1);rays(45,53,W,.46,Y);break
    case 66:tier(17,137,24,P,0);tier(12,97,28,W,1);rays(64,48,Y,.18,W);disk(12,G,65);break
    case 67:ring(5,136,84,B,0,9,'round frill');rays(82,42,Y,.16,O);disk(14,G,69);break
    case 68:ring(6,142,81,O,.4,17,'round frill eye');rays(91,47,D,.2,D);disk(24,G,68);break
    case 69:ring(4,141,104,P,.8,24,'round frill eye');rays(72,50,V,.12,W);disk(26,G,72);break
    case 70:ring(4,126,88,Y,0,8,'round frill');rays(52,43,O,.24,Y);disk(12,G,68);break
    case 71:for(let i=0;i<4;i++)ring(10-i,143-27*i,55-i*7,P,.7*i,14,'round',i*19);disk(18,Y,86);break
    case 72:ring(5,122,77,W,.16,7,'round frill');rays(106,48,Y,.41,Y);disk(15,Y,61);break
    case 73:ring(5,152,38,P,0,17,'pale frill');rays(13,32,W,.6,P,89);break
    case 74:ring(5,141,94,P,.44,9,'round eye');line(33,-47,98,W);x=33;y=-47;disk(14,Y,98);break
    case 75:ring(5,147,26,R);ring(5,107,67,W,.45,11,'round eye');rays(21,22,Y,.5);break
    case 76:ring(5,134,78,V,.09,38,'round');disk(17,W,56);disk(10,Y,70);break
    case 77:ring(5,128,66,P,.25,32,'round pale');disk(14,Y);break
    case 78:ring(24,151,24,P);tier(18,123,25,P,1);cluster(166,87,()=>line(0,-12,45,W),.78);break
    case 79:tier(16,138,34,P,0);tier(15,106,27,D,1);rays(164,90,W,.12,P,65);disk(52,D,75);break
    case 80:ring(19,128,26,R,0,35);rays(123,85,P,.4,W,79);disk(43,W,88);break
    case 81:rays(117,146,O,.59,Y,87);rays(68,89,O,.4,Y,94);disk(26,O,98);break
    case 82:tier(14,137,36,R,0);cluster(66,83,()=>{line(12,-27,33,R,10);disk(6,R,25)});break
    case 83:rays(320,131,R,.09,P);rays(132,86,P,.16,R,86);disk(15,W,85);break
    case 84:spray(78,114,R,19);rays(145,143,R,.1,Y,85);break
    case 85:cluster(134,111,()=>ring(5,18,5,B,0,17,'star'));break
    case 86:cluster(110,83,()=>{ring(6,16,6,y>29?G:D);disk(3,P)},1.43);break
    case 87:spray(62,120,V,24);break
    case 88:
      for(let i=0;i<41;i++){
        phase=ease(q,noise(i)*.37,1)
        const a=i*2.4,r=(54+noise(i)*101)*ease(phase,0,.65)
        x=y=z=0;line(r*cos(a),r*sin(a),21,G)
        x=r*cos(a);y=r*sin(a);z=21
        ring(6,14,4,P,a,0,'star')
      }
      break
    case 89:ring(5,164,79,Y,0,13,'star stripe');disk(17,D);break
    case 90:ring(5,155,89,D,.3,-19,'star frill');rays(39,51,P,.6,D);disk(18,R,65);break
    case 91:ring(5,145,84,Y,.32,17,'star spot');disk(49,D);disk(37,Y,55);disk(23,D,66);break
    case 92:ring(5,148,91,Y,.6,9,'star spot stripe');disk(42,R);ring(5,32,19,Y,0,8,'star',59);break
    case 93:ring(5,129,68,Y,.2,6,'star stripe');disk(61,R);disk(36,D,59);disk(16,Y,68);break
    case 94:cluster(23,112,()=>{ring(5,32,18,P,0,4,'star');ring(5,16,9,W,.5,2,'star',11);disk(4,R)});break
    case 95:cluster(9,87,()=>{ring(5,44,24,W,.2,5,'star');ring(5,21,12,P,.8,3,'star',18)});break
    case 96:cluster(12,93,()=>{ring(5,52,10,Y,0,-12);ring(5,32,12,W,.5,21,'star',12)});break
    case 97:ring(5,121,77,O,.3,17,'round eye');disk(30,D);break
    case 98:ring(5,141,83,B,.1,27,'round pale');disk(24,Y,52,.69);break
    case 99:ring(5,149,98,W,.3,21,'round');ring(5,137,6,G,.3,20,'',27);disk(21,W,59);break
    case 100:spathe(278,119,D,267,D,9,-50);break
    case 101:cluster(13,86,()=>{ring(5,26,15,W,0,4,'round');disk(11,D,54);rays(8,8,D)});break
    case 102:cluster(22,127,()=>bell(38,17,G,-.8,5,'vein',.3),.6);break
    case 103:ring(5,106,47,P,.2,39,'round');for(let i=0;i<5;i++){x=0;y=0;line(46*cos(i*tau/5),56*sin(i*tau/5),6,D)}disk(18,D,49);break
    case 104:ring(5,131,62,W,0,7,'frill');ring(4,98,31,P,.6,27,'spot');disk(15,Y,54);break
    case 105:cluster(5,77,()=>{ring(6,72,19,O,.4,48,'round');disk(17,Y,56)});break
    case 106:for(let i=0;i<19;i++){phase=ease(q,(i%4)*.08,1);x=0;y=0;ring(5,52,14,W,i*.33,33,'round',i*12)}disk(31,Y,64);break
    case 107:cluster(12,131,()=>bell(73,23,R,.8,4,'trumpet',-.24));break
    case 108:cluster(7,122,()=>bell(78,20,O,.4,6,'vein',.22));break
    case 109:cluster(7,96,()=>{bell(87,42,R,.9,4,'',.32);ring(3,20,5,Y)});break
    case 110:ring(9,118,59,R,0,8,'round');ring(6,31,10,Y);break
    case 111:for(let i=0;i<4;i++)ring(6-i,133-i*23,64-i*8,C,i*.8,15,'round frill',i*16);break
    case 112:cluster(17,105,()=>bell(34,20,R,.2,5,'',.2));break
    case 113:for(let i=0;i<2;i++){ring(2,49,27,R,0,0,'round');disk(21,D,39);rays(9,16,R,.2,Y)}break
    case 114:ring(5,165,102,R,.15,8,'star spot');disk(30,D);for(let i=0;i<5;i++){x=0;y=0;ring(6,17,10,Y,i,0,'star',61)}break
    case 115:ring(5,152,29,D,.2,0,'star frill');ring(5,125,22,P,.2,0,'star frill');disk(27,D);break
    case 116:cluster(13,118,()=>{bell(66,26,D,.8,8,'',-.16);ring(6,17,8,P)});break
    case 117:cluster(11,114,()=>{ring(5,35,18,V,0,7,'star');ring(5,20,7,W,.5,4,'star')});break
    case 118:for(let i=0;i<2;i++)ring(3,142-i*37,49-i*15,D,i*.35,-13,'frill',i*22);for(let i=0;i<15;i++){const a=i*.4;line(115*cos(a),115*sin(a),65,G)}break
    case 119:ring(3,133,48,P,0,37,'round');for(let i=0;i<3;i++)ring(3,108,21,W,i*2,15,'round',i*24);disk(19,Y,68);break
  }
  m.part=0
}

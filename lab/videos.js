"use strict";
/* Mission Lab: narrated video panel in Orbits & Space (v26).
   TO SWAP A VIDEO: overwrite lab/media/<name>-en.mp4 (or -ar.mp4) and the matching .jpg poster, then bump VIDEO_V below.
   Add another video by adding one object to VIDEOS. The panel follows the EN / عربي toggle. */
(function(){
const VIDEO_V="1";
const VIDEOS=[
 {id:"orbvideo",area:"space",before:"orbits",sub:"subVideo",
  src:{en:"media/orbital-elements-en.mp4",ar:"media/orbital-elements-ar.mp4"},
  poster:{en:"media/orbital-elements-en.jpg",ar:"media/orbital-elements-ar.jpg"},
  title:{en:"Watch: the six orbital elements",ar:"شاهد: العناصر المدارية الستة"},
  hint:{en:"A 2-minute narrated tour: a, e, i, RAAN, argument of perigee and true anomaly, one at a time, on a real Earth.",ar:"جولة بالشرح الصوتي: a وe وi وRAAN وزاوية الحضيض والشذوذ الحقيقي، واحد واحد على أرض حقيقية."},
  credit:{en:"Earth texture: Solar System Scope.",ar:"نسيج الأرض: Solar System Scope."}},
 {id:"vid-leo",area:"space",before:"orbits",sub:"subVidLeo",
  src:{en:"media/leo-en.mp4",ar:"media/leo-ar.mp4"},
  poster:{en:"media/leo-en.jpg",ar:"media/leo-ar.jpg"},
  title:{en:"Watch: low Earth orbit (LEO)",ar:"شاهد: المدار الأرضي المنخفض LEO"},
  hint:{en:"Narrated lesson: what LEO is, who flies there, and why satellites up there move so fast.",ar:"درس بالشرح الصوتي: يعني إيه LEO، مين بيطير هناك، وليه السواتل بتليف بسرعة كبيرة."},
  credit:{en:"Earth texture: Solar System Scope.",ar:"نسيج الأرض: Solar System Scope."}},
 {id:"vid-meo",area:"space",before:"orbits",sub:"subVidMeo",
  src:{en:"media/meo-en.mp4",ar:"media/meo-ar.mp4"},
  poster:{en:"media/meo-en.jpg",ar:"media/meo-ar.jpg"},
  title:{en:"Watch: medium Earth orbit (MEO)",ar:"شاهد: المدار الأرضي المتوسط MEO"},
  hint:{en:"Narrated lesson: the navigation zone, GPS and GLONASS, and twelve-hour orbits.",ar:"درس بالشرح الصوتي: منطقة الملاحة، GPS وGLONASS، ومدارات الاتناشر ساعة."},
  credit:{en:"Earth texture: Solar System Scope.",ar:"نسيج الأرض: Solar System Scope."}},
 {id:"vid-geo",area:"space",before:"orbits",sub:"subVidGeo",
  src:{en:"media/geo-en.mp4",ar:"media/geo-ar.mp4"},
  poster:{en:"media/geo-en.jpg",ar:"media/geo-ar.jpg"},
  title:{en:"Watch: geostationary orbit (GEO)",ar:"شاهد: المدار الثابت GEO"},
  hint:{en:"Narrated lesson: parking over one spot on the equator, TV and weather satellites, and why the altitude is exact.",ar:"درس بالشرح الصوتي: الوقوف فوق نقطة واحدة على خط الاستواء، سواتل التلفزيون والطقس، وليه الارتفاع مظبوط."},
  credit:{en:"Earth texture: Solar System Scope.",ar:"نسيج الأرض: Solar System Scope."}},
 {id:"vid-sso",area:"space",before:"orbits",sub:"subVidSso",
  src:{en:"media/sso-en.mp4",ar:"media/sso-ar.mp4"},
  poster:{en:"media/sso-en.jpg",ar:"media/sso-ar.jpg"},
  title:{en:"Watch: SSO, the sun-synchronous orbit",ar:"شاهد: SSO، المدار المتزامن مع الشمس"},
  hint:{en:"Narrated lesson: the near-polar orbit that follows the Sun, so every photo has the same light.",ar:"درس بالشرح الصوتي: المدار شبه القطبي اللي بيلحق الشمس، فكل صورة بنفس الإضاءة."},
  credit:{en:"Earth texture: Solar System Scope.",ar:"نسيج الأرض: Solar System Scope."}},
 {id:"vid-heo",area:"space",before:"orbits",sub:"subVidHeo",
  src:{en:"media/heo-en.mp4",ar:"media/heo-ar.mp4"},
  poster:{en:"media/heo-en.jpg",ar:"media/heo-ar.jpg"},
  title:{en:"Watch: HEO, the Molniya orbit",ar:"شاهد: HEO، مدار مولنيا"},
  hint:{en:"Narrated lesson: the stretched ellipse that slows down over the far north.",ar:"درس بالشرح الصوتي: القطع الناقص المستطيل اللي بيهدى فوق أقصى الشمال."},
  credit:{en:"Earth texture: Solar System Scope.",ar:"نسيج الأرض: Solar System Scope."}},
 {id:"vid-orb",area:"space",before:"orbits",sub:"subVidOrb",
  src:{en:"media/orb-en.mp4",ar:"media/orb-ar.mp4"},
  poster:{en:"media/orb-en.jpg",ar:"media/orb-ar.jpg"},
  title:{en:"Watch: what is an orbit?",ar:"شاهد: يعني إيه مدار؟"},
  hint:{en:"Narrated lesson: falling that keeps missing the ground, and why astronauts float.",ar:"درس بالشرح الصوتي: سقوط بيفضل يغلط الأرض، وليه رواد الفضاء بيعوموا."},
  credit:{en:"Earth texture: Solar System Scope.",ar:"نسيج الأرض: Solar System Scope."}},
 {id:"vid-kep",area:"space",before:"orbits",sub:"subVidKep",
  src:{en:"media/kep-en.mp4",ar:"media/kep-ar.mp4"},
  poster:{en:"media/kep-en.jpg",ar:"media/kep-ar.jpg"},
  title:{en:"Watch: Kepler's three laws",ar:"شاهد: قوانين كبلر التلاتة"},
  hint:{en:"Narrated lesson: ellipses with Earth at a focus, equal areas in equal times, and why bigger orbits take longer.",ar:"درس بالشرح الصوتي: قطع ناقص والأرض في بؤرة، مساحات متساوية في أزمنة متساوية، وليه المدار الأكبر بياخد وقت أطول."},
  credit:{en:"Earth texture: Solar System Scope.",ar:"نسيج الأرض: Solar System Scope."}},
 {id:"vid-sat",area:"space",before:"orbits",sub:"subVidSat",
  src:{en:"media/sat-en.mp4",ar:"media/sat-ar.mp4"},
  poster:{en:"media/sat-en.jpg",ar:"media/sat-ar.jpg"},
  title:{en:"Watch: anatomy of a satellite",ar:"شاهد: تشريح القمر الصناعي"},
  hint:{en:"Narrated lesson: payload vs bus, power, computers, antennas, thermal, and CubeSats.",ar:"درس بالشرح الصوتي: الحمولة والجسم، الطاقة، الكمبيوتر، الهوائيات، الحرارة، والكيوبسات."},
  credit:{en:"Earth texture: Solar System Scope.",ar:"نسيج الأرض: Solar System Scope."}},
 {id:"vid-adc",area:"space",before:"orbits",sub:"subVidAdc",
  src:{en:"media/adc-en.mp4",ar:"media/adc-ar.mp4"},
  poster:{en:"media/adc-en.jpg",ar:"media/adc-ar.jpg"},
  title:{en:"Watch: attitude control (ADCS)",ar:"شاهد: التحكم في الاتجاه (ADCS)"},
  hint:{en:"Narrated lesson: sensors that know the attitude, reaction wheels, magnetorquers, thrusters, and the Kalman filter.",ar:"درس بالشرح الصوتي: حساسات بتعرف الاتجاه، عجلات رد الفعل، مغناطيسات التحكم، الدافعات، وفلتر كالمان."},
  credit:{en:"Earth texture: Solar System Scope.",ar:"نسيج الأرض: Solar System Scope."}},
 {id:"vid-hoh",area:"space",before:"orbits",sub:"subVidHoh",
  src:{en:"media/hoh-en.mp4",ar:"media/hoh-ar.mp4"},
  poster:{en:"media/hoh-en.jpg",ar:"media/hoh-ar.jpg"},
  title:{en:"Watch: Hohmann transfer and delta-v",ar:"شاهد: نقلة هومان ودلتا-في"},
  hint:{en:"Narrated lesson: the two-burn move, transfer time, delta-v as fuel budget, and the rocket equation.",ar:"درس بالشرح الصوتي: النقلة بالحرقتين، زمن النقل، دلتا-في كميزانية وقود، ومعادلة الصاروخ."},
  credit:{en:"Earth texture: Solar System Scope.",ar:"نسيج الأرض: Solar System Scope."}},
 {id:"vid-dop",area:"space",before:"orbits",sub:"subVidDop",
  src:{en:"media/dop-en.mp4",ar:"media/dop-ar.mp4"},
  poster:{en:"media/dop-en.jpg",ar:"media/dop-ar.jpg"},
  title:{en:"Watch: ground stations and Doppler",ar:"شاهد: المحطات الأرضية ودوبلر"},
  hint:{en:"Narrated lesson: passes over a station, line-of-sight windows, the Doppler shift, and how stations find satellites.",ar:"درس بالشرح الصوتي: العبور فوق المحطة، نافذة الرؤية، إزاحة دوبلر، وإزاي المحطة بتلاقي القمر."},
  credit:{en:"Earth texture: Solar System Scope.",ar:"نسيج الأرض: Solar System Scope."}},
 {id:"vid-gns",area:"space",before:"orbits",sub:"subVidGns",
  src:{en:"media/gns-en.mp4",ar:"media/gns-ar.mp4"},
  poster:{en:"media/gns-en.jpg",ar:"media/gns-ar.jpg"},
  title:{en:"Watch: GNSS constellations and accuracy",ar:"شاهد: كوكبات الملاحة والدقة"},
  hint:{en:"Narrated lesson: GPS, GLONASS, Galileo, BeiDou, error sources, DOP geometry, and fixes from meters to centimeters.",ar:"درس بالشرح الصوتي: GPS وGLONASS وGalileo وBeiDou، مصادر الخطأ، هندسة DOP، وتصحيحات من أمتار لسنتيمترات."},
  credit:{en:"Earth texture: Solar System Scope.",ar:"نسيج الأرض: Solar System Scope."}},
 {id:"vid-rel",area:"space",before:"orbits",sub:"subVidRel",
  src:{en:"media/rel-en.mp4",ar:"media/rel-ar.mp4"},
  poster:{en:"media/rel-en.jpg",ar:"media/rel-ar.jpg"},
  title:{en:"Watch: relativity inside your phone",ar:"شاهد: النسبية جوه تليفونك"},
  hint:{en:"Narrated lesson: why GPS clocks run 38 microseconds fast every day, and how engineers fix it.",ar:"درس بالشرح الصوتي: ليه ساعات GPS بتسبق 38 ميكروثانية كل يوم، والمهندسين بيصلحوها إزاي."},
  credit:{en:"Earth texture: Solar System Scope.",ar:"نسيج الأرض: Solar System Scope."}},
 {id:"vid-nav",area:"space",before:"orbits",sub:"subVidNav",
  src:{en:"media/nav-en.mp4",ar:"media/nav-ar.mp4"},
  poster:{en:"media/nav-en.jpg",ar:"media/nav-ar.jpg"},
  title:{en:"Watch: navigation for robots and spacecraft",ar:"شاهد: الملاحة للروبوتات والفضاء"},
  hint:{en:"Narrated lesson: IMU drift, GNSS fixes, cameras and lidar, the Kalman filter, visual odometry, and SLAM.",ar:"درس بالشرح الصوتي: انحراف الـIMU، تحديد الأقمار، الكاميرات والليدار، فلتر كالمان، الـvisual odometry، والـSLAM."},
  credit:{en:"Earth texture: Solar System Scope.",ar:"نسيج الأرض: Solar System Scope."}},
 {id:"vid-deb",area:"space",before:"orbits",sub:"subVidDeb",
  src:{en:"media/deb-en.mp4",ar:"media/deb-ar.mp4"},
  poster:{en:"media/deb-en.jpg",ar:"media/deb-ar.jpg"},
  title:{en:"Watch: space debris and safety",ar:"شاهد: حطام الفضاء والأمان"},
  hint:{en:"Narrated lesson: junk at 8 km/s, tracking and dodging, end-of-life rules, and the Kessler syndrome.",ar:"درس بالشرح الصوتي: حطام بسرعة 8 كم/ث، التتبع والتفادي، قواعد نهاية العمر، ومتلازمة كيسلر."},
  credit:{en:"Earth texture: Solar System Scope.",ar:"نسيج الأرض: Solar System Scope."}},
 {id:"vid-ohm",area:"robotics",before:"elec",sub:"subVidOhm",
  src:{en:"media/ohm-en.mp4",ar:"media/ohm-ar.mp4"},
  poster:{en:"media/ohm-en.jpg",ar:"media/ohm-ar.jpg"},
  title:{en:"Watch: Ohm's law and resistors",ar:"شاهد: قانون أوم والمقاومات"},
  hint:{en:"Narrated lesson: voltage pushes, current flows, resistance holds it back, and one line of arithmetic keeps your LED alive.",ar:"درس بالشرح الصوتي: الجهد بيدفع، والتيار بيمشي، والمقاومة بتمسكه، وسطر حساب واحد بيخلي الـLED عايش."},
  credit:{en:"Earth texture: Solar System Scope.",ar:"نسيج الأرض: Solar System Scope."}},
 {id:"vid-brd",area:"robotics",before:"elec",sub:"subVidBrd",
  src:{en:"media/brd-en.mp4",ar:"media/brd-ar.mp4"},
  poster:{en:"media/brd-en.jpg",ar:"media/brd-ar.jpg"},
  title:{en:"Watch: breadboard basics",ar:"شاهد: أساسيات البريدبورد"},
  hint:{en:"Narrated lesson: power rails, columns of five, the gap in the middle, and one shared ground, no soldering.",ar:"درس بالشرح الصوتي: سكك الكهربا، أعمدة من خمسة، الفاصل في النص، وأرضي واحد مشترك، من غير لحام."},
  credit:{en:"Earth texture: Solar System Scope.",ar:"نسيج الأرض: Solar System Scope."}},
 {id:"vid-sig",area:"robotics",before:"elec",sub:"subVidSig",
  src:{en:"media/sig-en.mp4",ar:"media/sig-ar.mp4"},
  poster:{en:"media/sig-en.jpg",ar:"media/sig-ar.jpg"},
  title:{en:"Watch: digital vs analog signals",ar:"شاهد: الإشارات الرقمية والتناظرية"},
  hint:{en:"Narrated lesson: two states or a whole range, the Uno's ten-bit ADC, and why the Pi needs an MCP3008.",ar:"درس بالشرح الصوتي: حالتين أو مدى كامل، الـADC بتاع الأونو، وليه الباي محتاج MCP3008."},
  credit:{en:"Earth texture: Solar System Scope.",ar:"نسيج الأرض: Solar System Scope."}},
 {id:"vid-pwm",area:"robotics",before:"elec",sub:"subVidPwm",
  src:{en:"media/pwm-en.mp4",ar:"media/pwm-ar.mp4"},
  poster:{en:"media/pwm-en.jpg",ar:"media/pwm-ar.jpg"},
  title:{en:"Watch: PWM and duty cycle",ar:"شاهد: الـPWM ونسبة التشغيل"},
  hint:{en:"Narrated lesson: flip a pin fast, set the duty cycle, and a digital pin pretends to be analog, for LEDs, motors and servos.",ar:"درس بالشرح الصوتي: بدّل الطرف بسرعة، وظبط نسبة التشغيل، والطرف الرقمي هيمثّل إنه تناظري، لليدات والموتورات والسيرفو."},
  credit:{en:"Earth texture: Solar System Scope.",ar:"نسيج الأرض: Solar System Scope."}},
 {id:"vid-bus",area:"robotics",before:"elec",sub:"subVidBus",
  src:{en:"media/bus-en.mp4",ar:"media/bus-ar.mp4"},
  poster:{en:"media/bus-en.jpg",ar:"media/bus-ar.jpg"},
  title:{en:"Watch: UART, I2C and SPI",ar:"شاهد: UART وI2C وSPI"},
  hint:{en:"Narrated lesson: UART for one module, I2C for many sensors, SPI for speed, and how to find every sensor's address.",ar:"درس بالشرح الصوتي: UART لموديول واحد، وI2C لحساسات كتير، وSPI للسرعة، وإزاي تعرف عنوان كل حساس."},
  credit:{en:"Earth texture: Solar System Scope.",ar:"نسيج الأرض: Solar System Scope."}},
 {id:"vid-mot",area:"robotics",before:"elec",sub:"subVidMot",
  src:{en:"media/mot-en.mp4",ar:"media/mot-ar.mp4"},
  poster:{en:"media/mot-en.jpg",ar:"media/mot-ar.jpg"},
  title:{en:"Watch: motors and drivers",ar:"شاهد: الموتورات والـDrivers"},
  hint:{en:"Narrated lesson: why a pin must never drive a motor, transistors and H-bridges, the flyback diode, and shared grounds.",ar:"درس بالشرح الصوتي: ليه ممنوع الطرف يشغّل موتور مباشرة، الترانزستور والـH-bridge، الدايود، والأرضي المشترك."},
  credit:{en:"Earth texture: Solar System Scope.",ar:"نسيج الأرض: Solar System Scope."}},
 {id:"vid-pwr",area:"robotics",before:"elec",sub:"subVidPwr",
  src:{en:"media/pwr-en.mp4",ar:"media/pwr-ar.mp4"},
  poster:{en:"media/pwr-en.jpg",ar:"media/pwr-ar.jpg"},
  title:{en:"Watch: power and safety rules",ar:"شاهد: قواعد الكهربا والأمان"},
  hint:{en:"Narrated lesson: five small rules before power-up, right voltage, right polarity, no shorts, power off to rewire, and a solid supply.",ar:"درس بالشرح الصوتي: خمس قواعد صغيرة قبل التشغيل: فولت صح، قطبية صح، ممنوع الماس، افصل قبل التغيير، وشاحن محترم."},
  credit:{en:"Earth texture: Solar System Scope.",ar:"نسيج الأرض: Solar System Scope."}},
 {id:"vid-btn",area:"robotics",before:"elec",sub:"subVidBtn",
  src:{en:"media/btn-en.mp4",ar:"media/btn-ar.mp4"},
  poster:{en:"media/btn-en.jpg",ar:"media/btn-ar.jpg"},
  title:{en:"Watch: buttons, pull-ups and debounce",ar:"شاهد: الزراير والـpull-up والـdebounce"},
  hint:{en:"Narrated lesson: floating pins, pull-up resistors, why pressed reads low, and debouncing the bounce.",ar:"درس بالشرح الصوتي: الطرف العايم، مقاومة الـpull-up، ليه مضغوط يعني واطي، وإزاي تعمل debounce للترعادة."},
  credit:{en:"Earth texture: Solar System Scope.",ar:"نسيج الأرض: Solar System Scope."}},
 {id:"vid-nlt",area:"robotics",before:"elec",sub:"subVidNlt",
  src:{en:"media/nlt-en.mp4",ar:"media/nlt-ar.mp4"},
  poster:{en:"media/nlt-en.jpg",ar:"media/nlt-ar.jpg"},
  title:{en:"Watch: build a night light",ar:"شاهد: ابني أباجورة بالحساس"},
  hint:{en:"Narrated project: an LDR night light, a voltage divider for sensing, a PWM pin for dimming, and three lines of code.",ar:"مشروع بالشرح الصوتي: أباجورة بالـLDR، مقسّم جهد للإحساس، وطرف PWM للتعتيم، وتلات سطور كود."},
  credit:{en:"Earth texture: Solar System Scope.",ar:"نسيج الأرض: Solar System Scope."}},
 {id:"vid-prn",area:"robotics",before:"python",sub:"subVidPrn",
  src:{en:"media/prn-en.mp4",ar:"media/prn-ar.mp4"},
  poster:{en:"media/prn-en.jpg",ar:"media/prn-ar.jpg"},
  title:{en:"Watch: your first Python program",ar:"شاهد: أول برنامج بايثون ليك"},
  hint:{en:"Narrated lesson: what a program is, the print function, strings in quotes, and running your first line.",ar:"درس بالشرح الصوتي: يعني إيه برنامج، دالة print، النصوص بين علامات التنصيص، وتشغيل أول سطر."},
  credit:{en:"Earth texture: Solar System Scope.",ar:"نسيج الأرض: Solar System Scope."}},
 {id:"vid-var",area:"robotics",before:"python",sub:"subVidVar",
  src:{en:"media/var-en.mp4",ar:"media/var-ar.mp4"},
  poster:{en:"media/var-en.jpg",ar:"media/var-ar.jpg"},
  title:{en:"Watch: variables and naming",ar:"شاهد: المتغيرات والتسمية"},
  hint:{en:"Narrated lesson: variables as named boxes, assignment, types (string, int, float, bool), and naming rules.",ar:"درس بالشرح الصوتي: المتغيرات كعلب ليها أسماء، الإسناد، الأنواع string وint وfloat وbool، وقواعد التسمية."},
  credit:{en:"Earth texture: Solar System Scope.",ar:"نسيج الأرض: Solar System Scope."}},
 {id:"vid-loo",area:"robotics",before:"python",sub:"subVidLoo",
  src:{en:"media/loo-en.mp4",ar:"media/loo-ar.mp4"},
  poster:{en:"media/loo-en.jpg",ar:"media/loo-ar.jpg"},
  title:{en:"Watch: loops, for and while",ar:"شاهد: الحلقات for وwhile"},
  hint:{en:"Narrated lesson: repeating with for and range, looping with while, and avoiding infinite loops.",ar:"درس بالشرح الصوتي: التكرار بـfor وrange، الحلقات بـwhile، وإزاي تتجنب الحلقة اللانهائية."},
  credit:{en:"Earth texture: Solar System Scope.",ar:"نسيج الأرض: Solar System Scope."}},
 {id:"vid-fun",area:"robotics",before:"python",sub:"subVidFun",
  src:{en:"media/fun-en.mp4",ar:"media/fun-ar.mp4"},
  poster:{en:"media/fun-en.jpg",ar:"media/fun-ar.jpg"},
  title:{en:"Watch: functions, your own commands",ar:"شاهد: الدوال، أوامر من صنعك"},
  hint:{en:"Narrated lesson: def builds a function, arguments feed it data, and return hands back a result.",ar:"درس بالشرح الصوتي: def بتبني دالة، والمدخلات بتغذّيها بالبيانات، وreturn بترجّع النتيجة."},
  credit:{en:"Earth texture: Solar System Scope.",ar:"نسيج الأرض: Solar System Scope."}},
 {id:"vid-gio",area:"robotics",before:"python",sub:"subVidGio",
  src:{en:"media/gio-en.mp4",ar:"media/gio-ar.mp4"},
  poster:{en:"media/gio-en.jpg",ar:"media/gio-ar.jpg"},
  title:{en:"Watch: GPIO, blink an LED on the Pi",ar:"شاهد: GPIO، ومّض LED على الباي"},
  hint:{en:"Narrated lesson: gpiozero turns pins into Python objects, and an LED on GPIO17 blinks in two lines.",ar:"درس بالشرح الصوتي: gpiozero بتحوّل الأطراف لكائنات بايثون، وLED على GPIO17 بيومض بسطرين."},
  credit:{en:"Earth texture: Solar System Scope.",ar:"نسيج الأرض: Solar System Scope."}},
 {id:"vid-inp",area:"robotics",before:"python",sub:"subVidInp",
  src:{en:"media/inp-en.mp4",ar:"media/inp-ar.mp4"},
  poster:{en:"media/inp-en.jpg",ar:"media/inp-ar.jpg"},
  title:{en:"Watch: button input, reading the world",ar:"شاهد: مدخل الزرار، قراءة العالم"},
  hint:{en:"Narrated lesson: a Button object reads a pin and runs your function when pressed, no loop needed.",ar:"درس بالشرح الصوتي: كائن Button بيقرا الطرف وبينفّذ الدالة عند الضغط، من غير حلقة."},
  credit:{en:"Earth texture: Solar System Scope.",ar:"نسيج الأرض: Solar System Scope."}},
 {id:"vid-mlw",area:"ai",before:"aiLessonsPanel",sub:"subVidMlw",
  src:{en:"media/mlw-en.mp4",ar:"media/mlw-ar.mp4"},
  poster:{en:"media/mlw-en.jpg",ar:"media/mlw-ar.jpg"},
  title:{en:"Watch: what is machine learning?",ar:"شاهد: يعني إيه تعلّم آلة؟"},
  hint:{en:"Narrated lesson: you write the rules, or the computer finds them from examples, and the three families of learning.",ar:"درس بالشرح الصوتي: يا إنت تكتب القواعد، يا الكمبيوتر يلاقيها من الأمثلة، والتلات عائلات للتعلّم."},
  credit:{en:"Earth texture: Solar System Scope.",ar:"نسيج الأرض: Solar System Scope."}},
 {id:"vid-npy",area:"ai",before:"aiLessonsPanel",sub:"subVidNpy",
  src:{en:"media/npy-en.mp4",ar:"media/npy-ar.mp4"},
  poster:{en:"media/npy-en.jpg",ar:"media/npy-ar.jpg"},
  title:{en:"Watch: data with NumPy",ar:"شاهد: البيانات مع NumPy"},
  hint:{en:"Narrated lesson: arrays hold many numbers, work without loops, and come with statistics built in.",ar:"درس بالشرح الصوتي: المصفوفات بتشيل أرقام كتير، بتشتغل من غير حلقات، ومعاها إحصاء جاهز."},
  credit:{en:"Earth texture: Solar System Scope.",ar:"نسيج الأرض: Solar System Scope."}},
 {id:"vid-reg",area:"ai",before:"aiLessonsPanel",sub:"subVidReg",
  src:{en:"media/reg-en.mp4",ar:"media/reg-ar.mp4"},
  poster:{en:"media/reg-en.jpg",ar:"media/reg-ar.jpg"},
  title:{en:"Watch: your first model, linear regression",ar:"شاهد: أول نموذج ليك، الانحدار الخطي"},
  hint:{en:"Narrated lesson: fit finds the best line, predict reads it, and the errors say how much to trust it.",ar:"درس بالشرح الصوتي: fit بتلاقي أفضل خط، وpredict بتقراه، والأخطاء بتقول تثق قد إيه."},
  credit:{en:"Earth texture: Solar System Scope.",ar:"نسيج الأرض: Solar System Scope."}},
 {id:"vid-knn",area:"ai",before:"aiLessonsPanel",sub:"subVidKnn",
  src:{en:"media/knn-en.mp4",ar:"media/knn-ar.mp4"},
  poster:{en:"media/knn-en.jpg",ar:"media/knn-ar.jpg"},
  title:{en:"Watch: k-nearest neighbors",ar:"شاهد: أقرب الجيران"},
  hint:{en:"Narrated lesson: every example is a dot, distance measures similarity, and the k closest neighbors vote.",ar:"درس بالشرح الصوتي: كل مثال نقطة، والمسافة بتقيس التشابه، وأقرب كاف جار بيصوتوا."},
  credit:{en:"Earth texture: Solar System Scope.",ar:"نسيج الأرض: Solar System Scope."}},
 {id:"vid-ovr",area:"ai",before:"aiLessonsPanel",sub:"subVidOvr",
  src:{en:"media/ovr-en.mp4",ar:"media/ovr-ar.mp4"},
  poster:{en:"media/ovr-en.jpg",ar:"media/ovr-ar.jpg"},
  title:{en:"Watch: overfitting, when memorizing fails",ar:"شاهد: الحفظ الأعمى، لما الحفظ يبوظ"},
  hint:{en:"Narrated lesson: perfect on training data can mean lost on new data. Watch test error and stop at the sweet spot.",ar:"درس بالشرح الصوتي: المثالية مع بيانات التدريب ممكن تعني تايه مع الجديدة. راقب خطأ الاختبار وقف عند النقطة المثالية."},
  credit:{en:"Earth texture: Solar System Scope.",ar:"نسيج الأرض: Solar System Scope."}},
 {id:"vid-net",area:"ai",before:"aiLessonsPanel",sub:"subVidNet",
  src:{en:"media/net-en.mp4",ar:"media/net-ar.mp4"},
  poster:{en:"media/net-en.jpg",ar:"media/net-ar.jpg"},
  title:{en:"Watch: a tiny neural network",ar:"شاهد: شبكة عصبية صغيرة"},
  hint:{en:"Narrated lesson: weighted sums plus bends, arranged in layers, trained by measuring the miss and nudging the weights.",ar:"درس بالشرح الصوتي: مجاميع مرجحة زائد انحناءات، مترتبة في طبقات، وبتتدرب بقياس الغلطة وتحريك الأوزان."},
  credit:{en:"Earth texture: Solar System Scope.",ar:"نسيج الأرض: Solar System Scope."}},
 {id:"vid-ocv",area:"ai",before:"aiLessonsPanel",sub:"subVidOcv",
  src:{en:"media/ocv-en.mp4",ar:"media/ocv-ar.mp4"},
  poster:{en:"media/ocv-en.jpg",ar:"media/ocv-ar.jpg"},
  title:{en:"Watch: seeing with OpenCV",ar:"شاهد: الرؤية بـOpenCV"},
  hint:{en:"Narrated lesson: frames are arrays, grey simplifies, blur smooths, Canny finds edges, and models find things.",ar:"درس بالشرح الصوتي: الإطارات مصفوفات، والرمادي بيبسط، والتغبيش بينعم، وCanny بيلاقي الحواف، والنماذج بتلاقي الحاجات."},
  credit:{en:"Earth texture: Solar System Scope.",ar:"نسيج الأرض: Solar System Scope."}},
 {id:"vid-ano",area:"ai",before:"aiLessonsPanel",sub:"subVidAno",
  src:{en:"media/ano-en.mp4",ar:"media/ano-ar.mp4"},
  poster:{en:"media/ano-en.jpg",ar:"media/ano-ar.jpg"},
  title:{en:"Watch: spot a bad sensor reading",ar:"شاهد: اكتشف قراءة حساس غلط"},
  hint:{en:"Narrated lesson: telemetry flows in, the mean and standard deviation describe normal, and the z-score flags the rest.",ar:"درس بالشرح الصوتي: التليمترية بتدخل، والمتوسط والانحراف المعياري بيوصفوا الطبيعي، والـz-score بيعلم على الباقي."},
  credit:{en:"Earth texture: Solar System Scope.",ar:"نسيج الأرض: Solar System Scope."}}
];
const L=()=>(typeof LANG!=="undefined"&&LANG==="ar")?"ar":"en";
if(typeof STR!=="undefined"){
 STR.en.subVideo="Video";STR.ar.subVideo="فيديو";
 STR.en.subVidLeo="Video: LEO";STR.ar.subVidLeo="فيديو: LEO";
 STR.en.subVidMeo="Video: MEO";STR.ar.subVidMeo="فيديو: MEO";
 STR.en.subVidGeo="Video: GEO";STR.ar.subVidGeo="فيديو: GEO";
 STR.en.subVidSso="Video: SSO";STR.ar.subVidSso="فيديو: SSO";
 STR.en.subVidHeo="Video: HEO";STR.ar.subVidHeo="فيديو: HEO";
 STR.en.subVidOrb="Video: orbits?";STR.ar.subVidOrb="فيديو: المدار؟";
 STR.en.subVidKep="Video: Kepler";STR.ar.subVidKep="فيديو: كبلر";
 STR.en.subVidSat="Video: anatomy";STR.ar.subVidSat="فيديو: التشريح";
 STR.en.subVidAdc="Video: ADCS";STR.ar.subVidAdc="فيديو: ADCS";
 STR.en.subVidHoh="Video: Hohmann";STR.ar.subVidHoh="فيديو: هومان";
 STR.en.subVidDop="Video: Doppler";STR.ar.subVidDop="فيديو: دوبلر";
 STR.en.subVidGns="Video: GNSS";STR.ar.subVidGns="فيديو: الملاحة";
 STR.en.subVidRel="Video: relativity";STR.ar.subVidRel="فيديو: النسبية";
 STR.en.subVidNav="Video: nav";STR.ar.subVidNav="فيديو: فين أنا؟";
 STR.en.subVidDeb="Video: debris";STR.ar.subVidDeb="فيديو: الحطام";
 STR.en.subVidOhm="Video: Ohm";STR.ar.subVidOhm="فيديو: أوم";
 STR.en.subVidBrd="Video: breadboard";STR.ar.subVidBrd="فيديو: البريدبورد";
 STR.en.subVidSig="Video: signals";STR.ar.subVidSig="فيديو: الإشارات";
 STR.en.subVidPwm="Video: PWM";STR.ar.subVidPwm="فيديو: PWM";
 STR.en.subVidBus="Video: buses";STR.ar.subVidBus="فيديو: الناقلات";
 STR.en.subVidMot="Video: motors";STR.ar.subVidMot="فيديو: الموتورات";
 STR.en.subVidPwr="Video: power rules";STR.ar.subVidPwr="فيديو: قواعد الكهربا";
 STR.en.subVidBtn="Video: buttons";STR.ar.subVidBtn="فيديو: الزراير";
 STR.en.subVidNlt="Video: night light";STR.ar.subVidNlt="فيديو: الأباجورة";
 STR.en.subVidPrn="Video: first program";STR.ar.subVidPrn="فيديو: أول برنامج";
 STR.en.subVidVar="Video: variables";STR.ar.subVidVar="فيديو: المتغيرات";
 STR.en.subVidLoo="Video: loops";STR.ar.subVidLoo="فيديو: الحلقات";
 STR.en.subVidFun="Video: functions";STR.ar.subVidFun="فيديو: الدوال";
 STR.en.subVidGio="Video: GPIO";STR.ar.subVidGio="فيديو: GPIO";
 STR.en.subVidInp="Video: button input";STR.ar.subVidInp="فيديو: الزرار";
 STR.en.subVidMlw="Video: what is ML";STR.ar.subVidMlw="فيديو: يعني إيه ML";
 STR.en.subVidNpy="Video: NumPy";STR.ar.subVidNpy="فيديو: NumPy";
 STR.en.subVidReg="Video: regression";STR.ar.subVidReg="فيديو: الانحدار";
 STR.en.subVidKnn="Video: k-NN";STR.ar.subVidKnn="فيديو: الجيران";
 STR.en.subVidOvr="Video: overfitting";STR.ar.subVidOvr="فيديو: الحفظ الأعمى";
 STR.en.subVidNet="Video: neural net";STR.ar.subVidNet="فيديو: شبكة عصبية";
 STR.en.subVidOcv="Video: OpenCV";STR.ar.subVidOcv="فيديو: OpenCV";
 STR.en.subVidAno="Video: anomalies";STR.ar.subVidAno="فيديو: الشذوذ";
}
function addSub(){try{
 if(typeof SUB==="undefined")return;
 for(let i=VIDEOS.length-1;i>=0;i--){const v=VIDEOS[i];const s=SUB[v.area];
  if(s&&!s.some(x=>x[0]==="#"+v.id))s.unshift(["#"+v.id,v.sub]);}
}catch(e){}}
function mount(v){
 const area=document.getElementById("area-"+v.area);if(!area)return;
 let sec=document.getElementById(v.id);
 if(!sec){
  sec=document.createElement("section");sec.className="panel vid-panel";sec.id=v.id;
  const ref=document.getElementById(v.before);
  if(ref&&ref.parentNode)ref.parentNode.insertBefore(sec,ref);else area.firstElementChild&&area.firstElementChild.prepend(sec);
 }
 const l=L();if(sec.dataset.l===l)return;sec.dataset.l=l;
 const q="?v="+VIDEO_V;
 sec.innerHTML=`<h2>${v.title[l]}</h2><p class="hint">${v.hint[l]}</p>
  <div class="vid-wrap"><video controls playsinline preload="metadata" poster="${v.poster[l]}${q}" src="${v.src[l]}${q}"></video></div>
  <p class="vid-credit">${v.credit[l]}</p>`;
}
function run(){addSub();VIDEOS.forEach(mount)}
(window.EXT_RENDER=window.EXT_RENDER||[]).push(run);
run();
})();

# 광주대학교 3D 캠퍼스 지도

[지도 열기](https://taehyeonglim.github.io/gwangju-campus-3d/) · [Google 지도](https://www.google.com/maps/search/?api=1&query=광주대학교+효덕로+277) · [학교 캠퍼스 VR](https://www.gwangju.ac.kr/page/?mn=871&site=pvr)

광주광역시 남구 효덕로 277 일대의 지형과 교정을 담은 비공식 3D 모형입니다. 지면과 건물 모두 미터 단위이며 지형의 수직 배율은 1배입니다.

- 마우스 드래그로 회전하고 오른쪽 버튼으로 이동합니다. 휴대폰에서는 한 손가락으로 회전하고 두 손가락으로 이동하거나 확대합니다.
- 건물을 누르거나 검색하면 해당 위치로 이동하며 정문과의 표고 차를 표시합니다.
- 고도 지도는 건물과 나무를 숨기고 5m 간격의 등고선과 캠퍼스 경계를 표시합니다. 지면을 눌러 지점별 추정 표고를 확인합니다.
- 고도 단면은 정문에서 행정관 앞을 돌아 호심관에 이르는 도로 한 구간을 예시로 삼았습니다. 거리 표시는 수평 투영 거리이며 실제 보행 경로를 보장하지 않습니다.

## 자료와 한계

Google 지도에서 학교 이름과 주소를 확인했습니다. Google 지도 이미지나 3D 타일을 포함하지 않습니다. 건물 이름은 학교 캠퍼스 안내와 대조했습니다. 건물 높이는 일부 공개 층수와 건물별 추정을 조합했으며 실제 외관, 수목, 출입구 등과 차이가 있습니다.

[가공한 지도 데이터](src/map.json) 중 건물, 도로, 경계 등은 © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)에서 추출 및 수정했습니다. 이 데이터베이스는 [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) 조건으로 제공합니다.

표고 데이터는 [Copernicus DEM GLO-30](https://doi.org/10.5270/ESA-c5d3d65)의 N35 E126 타일입니다. 약 30m 간격의 표면고도 자료로 수목과 건물의 영향을 포함합니다. 4m 렌더링 격자로 쌍선형 보간하고 운동장과 건물 터를 주변 표고에 맞추어 평탄화했습니다. 보간으로 실제 해상도가 향상되지는 않습니다. 개별 계단·옹벽·경사로나 측량 용도로 사용할 수 없습니다.

produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved.

## 실행과 수정

WebGL 2 지원 브라우저에서 index.html을 엽니다. 지도 실행에는 API 키나 외부 서버가 필요 없습니다. src/main.js 또는 src/map.json을 변경한 경우 npm ci 후 npm run build로 app.js를 갱신합니다. [Three.js 라이선스](LICENSE-three.txt).

로컬 좌표 원점은 북위 35.106°, 동경 126.895°입니다. x는 동쪽, z는 남쪽이며 단위는 m입니다. h는 북서쪽 (-268, -376)부터 동쪽으로 126열, 남쪽으로 201행의 4m 간격 표고 배열입니다. 저장 단위는 0.1m입니다.

[모집요강의 캠퍼스 배치도 32~33쪽](https://file.megastudy.net/FileServer/UNI_HWP/non_file/25jungsi/X25E07004.pdf#page=32)을 참조해 식품영양관과 호심미술관 등의 대략적인 위치를 보완했습니다. 고도 지도에서 두 곳을 선택하면 두 지점의 반올림한 표고 차와 직선의 수평 거리를 볼 수 있습니다. 흰색 점선은 OpenStreetMap의 학교 경계입니다.

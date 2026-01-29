/**
 * 객체를 선언하고, 객체 내부 프로퍼티를 .표기법과 []표기법을 이용하여 호출해보세요.
 *
 * 코드 실행 방법
 * 아래 Terminal에 아래 코드를 작성해주세요.
 * node answer.js
 */

// 브랜드, 색상, 최대시속, 탑승 인원 프로퍼티를 갖는 자동차 객체를 만들어주세요.

const car = {
  brand: 'KIA', // 브랜드: 'KIA'
  color: 'R', // 색상: R(red)
  'max-speed': 265, // 최대시속: 265
  passenger: 5, // 탑승인원: 5
};

// .표기법과 []표기법을 이용하여 각 프로퍼티를 출력해보세요.

const speed = 'max-speed';

console.log('브랜드: ' + car.brand);
console.log('색상: ' + car.color);
console.log('최대시속: ' + car['max-speed']);
console.log('최대시속: ' + car[speed]);
console.log('탑승인원: ' + car['passenger']);
console.log('탑승인원: ' + car.passenger);

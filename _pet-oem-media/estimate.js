const estimate = document.querySelector('.estimate');
const [animal, shape, pack, quantity] = estimate.querySelectorAll('select,input');
const letter = document.querySelector("#request blockquote");
function updateEstimate() {
  const valid = quantity.validity.valid;
  document.querySelector('.copy-tools button').disabled = !valid;
  document.querySelector('.copy-tools span').textContent = '';
  if (!valid) {
    letter.textContent = '販売予定数は1〜999,999の整数で入力するか、空欄にしてください。';
    return;
  }
  const units = quantity.value ? quantity.valueAsNumber.toLocaleString('ja-JP') + '点' : '未定';
  letter.textContent = animal.value + 'のサプリを企画しています。形状は' + shape.value +
    '、包装は' + pack.value + '、初回の販売予定数は' + units +
    'です。対応可能な仕様と、製造・充填・包材ごとの最低数量を教えてください。初回と、同じ仕様・数量で再発注する場合の総額を分けてお見積もりください。試作、検査、送料、消費税の扱いと、納品までの期間もお願いします。';
}
estimate.hidden = false;
estimate.addEventListener('input', updateEstimate);
updateEstimate();

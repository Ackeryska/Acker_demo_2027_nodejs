export default (item) => {
  const quantityLabel = item.quantity > 5 ? 'Много' : 'Мало';
  const quantityClass = item.quantity <= 3 ? 'low-stock' : '';
  return `
    <div class="tableItem ${quantityClass}">
      <img class="image" src='/src/assets/picture.png'></img>
      <div class="info">
        <div class="title">${item.manufacturer} | ${item.name} </div>
        <div class="meta-category">${item.category}</div>
        <div class="meta-quantity">${quantityLabel}</div>
        <div class="meta-composition">${item.composition}</div>
      </div>
      <div class="price">${item.price}</div>
    </div>
  `
}
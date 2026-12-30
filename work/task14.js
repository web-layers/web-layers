function sortProducts(products) {
 const copy = products.slice();

	copy.sort((a, b) => {
       if (a.price !== b.price) {
           return a.price - b.price;
       } 

        return a.name.localeCompare(b.name, 'ru');
    });

    return copy;
}
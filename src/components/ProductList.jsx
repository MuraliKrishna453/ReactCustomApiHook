

const ProductList = ({ data, loading}) => {
    if (loading) {
        return <div>Loading...</div>
    }


    return (
        <ul className="product=list">
         { data.map((product) => (
            <li key={product.id}>
                <strong>{product.title}</strong> - ${product.price}
            </li>
        ))
        }
        </ul>
    );
};

export default ProductList
import PropTypes from 'prop-types';

function List(props) {
    const category = props.category;
    const itemList = props.items;

    // itemList.sort((a, b) => a.name.localeCompare(b.name));               //// SORT ALPHABETICAL
    // itemList.sort((a, b) => b.name.localeCompare(a.name));               //// REVERSE ALPHABETICAL
    // itemList.sort((a, b) => a.calories - b.calories);                    //// SORT BY CALORIES NUMERIC
    // itemList.sort((a, b) => b.calories - a.calories);                    //// SORT BY CALORIES REVERSE NUMERIC
    // const lowCalItem = itemList.filter(item => item.calories < 100);     //// FILTER LOW CALORIES
    // const highCalItem = itemList.filter(item => item.calories >= 100);   //// FILTER HIGH CALORIES

    const listItems = itemList.map(item =>
        //// if not set key warning in console: React want each child in list should have unique "key" prop
                                        <li key={item.id}>
                                            {item.name}: &nbsp;
                                            {/* b tag makes text bold */}
                                            <b>{item.calories}</b>
                                        </li>);
    
    return( <>
                <h3 className="list-category">{category}</h3>
                <ol className="list-items">{listItems}</ol>
            </>);
}

List.propTypes = {
    category: PropTypes.string,
    //// arrayOf means has an array, shape method defines shape of each object
    items: PropTypes.arrayOf(PropTypes.shape({  id: PropTypes.number,
                                                name: PropTypes.string,
                                                calories: PropTypes.number})),
}

//// set default props to prevent category or array is missing
//// if array is missing, replace empty array to prevent map function error
List.defaultProps = {
    category: "Category",
    items: [],
}

export default List
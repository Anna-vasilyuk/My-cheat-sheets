const Item = (props) => (
  <li className='d-flex justify-content-between mb-2 mt-2 listItem'>
    <span>{props.text}</span>
    <div>
      <button className='btn btn-success mr-2'>Done</button>
      <button className='btn btn-danger'>Delete</button>
    </div>
  </li>
);

export default Item;

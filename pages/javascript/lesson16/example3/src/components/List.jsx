import Item from "./Item";

const List = (props) => (
  <ul className='listWrapper'>
    {props.todos.map((todo) => {
      return <Item text={todo} />;
    })}
  </ul>
);

export default List;

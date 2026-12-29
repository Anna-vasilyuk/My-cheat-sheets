const Form = (props) => (
  <form ref={props.formEl} className='d-flex mt-2' onSubmit={props.addItem} >
    <input name='todo' type='text' className='form-control' />
    <button type='submit' className='btn btn-primary'>
      Send
    </button>
  </form>
);

export default Form;

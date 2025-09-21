import React, { useState } from 'react';
import { utilFunctions } from './utilFunctions';
import { Formik, Form, Field, ErrorMessage} from 'formik';

const Todo = () => {
  const [tasks, changeTasks] = useState([]);
  const now = new Date();
  const dateNow = now.toISOString().split('T')[0];
  const timeNow = now.toISOString().split('T')[1].slice(0, 5);

  const createTask = (header, info, deadline, date, time) => {
    const newTask = {
      header: header,
      info: info,
      deadline: `${date} ${time}`,
      date: '',
      time: '',
      taskId: utilFunctions.randomId(),
      isDone: false,
    };
    changeTasks([...tasks, newTask]);
  };

  const removeTask = (taskIdGiven) => {
    const updatedTasks = tasks.filter((task) => task.taskId !== taskIdGiven);
    changeTasks(updatedTasks);
  }

  const toggleTaskDone = (taskIdGiven) => {
    const updatedTasks = tasks.map((task) => {
      if (taskIdGiven === task.taskId) {
        return {
          ...task, isDone: !task.isDone
        }
      }
      return task;
    })
    changeTasks(updatedTasks)
  }

  const validate = (values) => {
    const errors = {};

    if (!values.header) {
     errors.header = 'Missing header'; 
    } else if (values.header.length < 5) {
      errors.header = 'Length should be > 4';
    } else if (values.header.length > 20) {
      errors.header = 'length should be < 21'
    }

    if (!values.info) {
      errors.info = 'missing info';
    } else if (values.info.length < 5) {
      errors.info = 'info should be > 4'
    }

    if (!values.date) {
      errors.date = 'missing date';
    }

    if (!values.time) {
      errors.time = 'missing time'
    }

    return errors;
  }

  return (
    <div className="d-flex flex-column container-lg mt-3">
      <div
        id="tasks-display"
        className="border border-danger blur-filter-dark overflow-y-scroll"
        style={{ height: '30rem', width: '100%' }}
      >
        <ul className="list-group fs-5 rounded-0">
          {tasks.map((task) => (
            <li
              className={`list-group-item p-2 bg-transparent border border-danger border-start-0 border-end-0 ${task.isDone ? "opacity-50": ""}`}
              key={task.taskId}
            >
              <div className="d-flex gap-3 justify-content-between">
                <h4>{task.header}</h4>
                <span className="text-truncate">{task.info}</span>
                <div className="d-flex gap-3">
                  <span>{task.deadline}</span>
                  <button type="button" className="btn btn-success" onClick={() => {toggleTaskDone(task.taskId)}}>
                    ✅
                  </button>
                  <button type="button" className="btn btn-secondary" onClick={() => {removeTask(task.taskId)}}>
                    🗑️
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>


      <Formik
      validateOnChange={false}
      validateOnBlur={false}
      initialValues={{
        header: '',
        info: '',
        date: dateNow,
        time: timeNow,
      }}
    onSubmit={(values, actions) => {
      createTask(values.header, values.info, undefined, values.date, values.time);
      actions.resetForm()
    }}
    validate={validate}
      >
        <Form className="mt-3 d-flex flex-column">
          <div className='w-100 d-flex gap-3'>
            <ErrorMessage name='header' component='span' className='border border-danger p-2 blur-filter-dark mb-3 text-danger fw-bold' />
            <ErrorMessage name='date' component='span' className='border border-danger p-2 blur-filter-dark mb-3 text-danger fw-bold' />
            <ErrorMessage name='time' component='span' className='border border-danger p-2 blur-filter-dark mb-3 text-danger fw-bold' />
            <ErrorMessage name='info' component='span' className='border border-danger p-2 blur-filter-dark mb-3 text-danger fw-bold' />
          </div>
          <div className="mb-3">
            <Field
              type="text"
              className="form-control rounded-0 blur-filter"
              placeholder="Heading"
              name='header'
            />
          </div>
          <div className="mb-3 d-flex">
            <Field
              type="date"
              className="form-control text-center rounded-0 w-50 blur-filter"
              name='date'
            />
            <Field
              type="time"
              className="form-control text-center rounded-0 w-50 blur-filter"
              name='time'
            />
          </div>
          <div className="form-floating">
            <Field
              as="textarea"
              className="form-control blur-filter"
              placeholder="Leave a comment here"
              id="floatingTextarea2"
              style={{ height: '100px', resize: 'none' }}
              name='info'
            ></Field>
            <label htmlFor="floatingTextarea2">Task info</label>
          </div>
          <button type="submit" className="btn btn-danger mt-3 border-2 border-dark">
            Submit
          </button>
        </Form>
      </Formik>
    </div>
  );
};

export default Todo;

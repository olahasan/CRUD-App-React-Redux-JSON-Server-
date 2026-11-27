import React, { useEffect } from 'react';
import usePostDetails from "../hooks/use-post-details";
import { useDispatch } from 'react-redux';
import {editPost } from '../state/postSlice';
import { useNavigate } from 'react-router-dom';
import WithGuard from '../util/WithGuard';
import { useFormik } from "formik";
import { postSchema } from "../util/validationSchema";
import Loading from "../components/Loading";
import { Form , Button } from 'react-bootstrap'


const EditPost = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, record } = usePostDetails();

  useEffect(() => {
    return () => {
      dispatch({ type: "posts/cleanRecord" });
    };
  }, [dispatch]);

  const formik = useFormik({
    initialValues: {
      title: record ? record?.title : "",
      description: record ? record?.description : "",
    },
    enableReinitialize: true,
    validationSchema: postSchema,
    onSubmit: (values) => {
      dispatch(
        editPost({
          id: record.id,
          title: values.title,
          description: values.description,
        })
      )
        .unwrap()
        .then(() => navigate("/"));
    },
  });

  // useEffect(() => {
  //   if(record ){
  //     setTitle(record?.title);
  //     setDescription(record?.description);
  //   }
  // },[record ])

  // useEffect(()=>{
  //   return()=>{
  //     dispatch(cleanRcord())
  //     // dispatch({type: "posts/cleanRcord"});
  //   }
  // },[dispatch])

  // const formHandler = (e) => {
  //   e.preventDefault();
  //   dispatch(editPost({id: record?.id, title, description})).unwrap().then(() => navigate('/'));
  //  };

  return (
    <Form onSubmit={formik.handleSubmit}>
      <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
        <Form.Label>Title</Form.Label>
        <Form.Control
          type="text"
          name="title"
          onChange={formik.handleChange}
          value={formik.values.title}
          isInvalid={!!formik.errors.title}
        />
        <Form.Control.Feedback type="invalid">
          {formik.errors.title}
        </Form.Control.Feedback>
      </Form.Group>
      <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
        <Form.Label>Description</Form.Label>
        <Form.Control
          as="textarea"
          rows={3}
          name="description"
          onChange={formik.handleChange}
          value={formik.values.description}
          isInvalid={!!formik.errors.description}
        />
        <Form.Control.Feedback type="invalid">
          {formik.errors.description}
        </Form.Control.Feedback>
      </Form.Group>
      <Loading loading={loading} error={error}>
        <Button variant="primary" type="submit">
          Submit
        </Button>
      </Loading>
    </Form>
  );

  // return (
  //   // <Loading loading={dataLoading} error={dataError}>

  //     <Form onSubmit={formHandler}>
  //       <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
  //         <Form.Label>Title</Form.Label>
  //         <Form.Control type="text" value={title} onChange={(e)=>setTitle(e.target.value)}/>
  //       </Form.Group>
  //       <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
  //         <Form.Label>Description</Form.Label>
  //         <Form.Control as="textarea" rows={3} value={description} onChange={(e)=>setDescription(e.target.value)} />
  //       </Form.Group>

  //       <Loading loading={loading} error={error}> 
  //         <Button variant="primary" type='submit'>Submit</Button>
  //       </Loading>
  //     </Form>

  //   // </Loading>
  // );
};

export default WithGuard(EditPost) ;
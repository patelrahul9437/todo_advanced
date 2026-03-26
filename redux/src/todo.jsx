import { useState,useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTodo,removeTodo,updateTodo } from "./features/TodoSlice";
import axios from "axios";
import {toast} from "react-toastify";
import Button from 'react-bootstrap/Button';
import Badge from 'react-bootstrap/Badge';
import Modal from 'react-bootstrap/Modal';
import 'bootstrap/dist/css/bootstrap.min.css';
import {
  DndContext,
  closestCenter
} from "@dnd-kit/core";

import {
  arrayMove,
  SortableContext,
  useSortable,
  verticalListSortingStrategy
} from "@dnd-kit/sortable";

import { CSS } from "@dnd-kit/utilities";

function MyVerticallyCenteredModal({
  show,
  onHide,
  edittext,
  setEdittext,
  editdescription,
  setEditdescription,
  handleSaveUpdate,
  editpriority,
  setEditpriority,
  editexpireAt,
  setEditexpireAt
}) {

  return (
    <Modal
      show={show}
      onHide={onHide}
      size="lg"
      centered
    >
      <Modal.Header closeButton>
        <Modal.Title>
          Edit Todo
        </Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <h4>Title:</h4>
        <input
          type="text"
          value={edittext}
          onChange={(e)=>setEdittext(e.target.value)}
          className="p-1 rounded-lg outline"
        />

        <p>Description:</p>
        <input
          type="text"
          value={editdescription}
          onChange={(e)=>setEditdescription(e.target.value)}
          className="p-1 rounded-lg outline"
        />

        <p>Priority:</p>
        <select value={editpriority} onChange={(e)=>setEditpriority(e.target.value)} className="p-1 rounded-lg outline">
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
        <p>Expire At:</p>
        <input type="date" value={editexpireAt.length > 0 ? new Date(editexpireAt).toISOString().split("T")[0] : ""} onChange={(e) => setEditexpireAt(e.target.value)} className="p-1 rounded-lg outline" placeholder="Expire At"/>
      </Modal.Body>

      <Modal.Footer>
        <Button onClick={handleSaveUpdate}>Save</Button>
        <Button onClick={onHide}>Close</Button>
      </Modal.Footer>
    </Modal>
  )
}

const Todo = () => {
    const [input, setInput] = useState("")
    const dispatch = useDispatch()
    const [todo,setTodo] = useState([])
    const [editId,setEditId] = useState("")
    const [edittext, setEdittext] = useState("")
    const [description, setDescription] = useState("")
    const [modalShow, setModalShow] = useState(false);
    const [editdescription, setEditdescription] = useState("")
    const [priority, setPriority] = useState("low")
    const [editpriority, setEditpriority] = useState("low")
    const [expireAt, setExpireAt] = useState("")
    const [editexpireAt, setEditexpireAt] = useState("")

    const handleUpdate = async (id) => {
        setEditId(id)
        setEdittext(todo.find((item) => item._id === id).title)
        setEditdescription(todo.find((item) => item._id === id).description)
        setEditpriority(todo.find((item) => item._id === id).priority)
        setEditexpireAt(todo.find((item) => item._id === id).expireAt)
        setModalShow(true)
    }

    const handleSaveUpdate = async () => {
        try {
            const response = await axios.put(`http://localhost:3000/api/todo/${editId}`,{
                title:edittext,
                description:editdescription,
                priority:editpriority,
                expireAt:editexpireAt
            },{
                headers:{
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            })
            toast.success("Todo updated successfully")
            setModalShow(false)
            fetchData()
        } catch (error) {
            toast.error("Error updating todo")
        }
    }

    const handleDelete = async (id) => {
        try {
            const response = await axios.delete(`http://localhost:3000/api/todo/${id}`,{
                headers:{
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            })
            toast.success("Todo deleted successfully")
            fetchData()
        } catch (error) {
            toast.error("Error deleting todo")
        }
    }

      const remain_time = (date) => {
        const now = new Date();
        const diff = date - now;
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        if(days < 0){
            return (
              <Badge bg="danger" text="dark" className="text-white">Expired</Badge>
            );
        }
        if(days === 0){
            return(
              <Badge bg="warning" text="dark" className="text-white">{hours}h</Badge>
            );
        }
        return (
          <Badge bg="success" text="dark" className="text-white">{days}d {hours}h</Badge>
        );
      }

    useEffect(() => {
        fetchData()
    }, [])

            const fetchData = async () => {
            try {
            const response = await axios.get("http://localhost:3000/api/todo",{
                headers:{
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            })
            setTodo(response.data)
            } catch (error) {
            toast.error("Error fetching todo")
            }
        }

        const handleTodoAdd = async () => {
        if(!input || !description || !expireAt){
            toast.error("Please fill all the fields")
            return
        }
        try {
            const response = await axios.post("http://localhost:3000/api/todo",{
                title:input,
                description:description,
                priority:priority,
                expireAt:expireAt
            },{
                headers:{
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            })
        } catch (error) {
            toast.error("Error adding todo")
        }
        setInput("")
        setDescription("")
        setPriority("low")
        setExpireAt("")
        toast.success("Todo added successfully")
        fetchData()
    }

function SortableItem({ item, handleUpdate, handleDelete }) {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: item._id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="flex gap-2 border p-2 rounded-lg justify-between bg-white items-center shadow-md"
    >
      <div className="flex flex-row w-full justify-between">
        <div className="inner_first_desc">
          <p>Title : {item.title}</p>
          <p>Description : {item.description}</p>
        </div>
        <div className="inner_second_desc">
          <p>Priority : <span className="font-bold">{item.priority}</span></p>
          <p>Time Remaining : <span className="font-bold">{remain_time(new Date(item.expireAt))}</span></p>
        </div>
      </div>

      <div className="flex gap-2 flex-col ml-20">
        <button
          onClick={() => handleUpdate(item._id)}
          className="p-1 rounded-lg bg-green-400 text-white"
        >
          Update
        </button>

        <button
          onClick={() => handleDelete(item._id)}
          className="p-1 rounded-lg bg-red-400 text-white"
        >
          Delete
        </button>
      </div>
        <span {...attributes} {...listeners} className="cursor-grab">
          ☰
        </span>
    </div>
  );
}

const handleDragStart = () => {
  document.body.style.overflow = "hidden";
};


const handleDragEnd = async (event) => {
  document.body.style.overflow = "auto";
  const { active, over } = event;

  if (!over || active.id === over.id) return;

  const oldIndex = todo.findIndex(t => t._id === active.id);
  const newIndex = todo.findIndex(t => t._id === over.id);

  const updated = arrayMove(todo, oldIndex, newIndex);

  setTodo(updated);

  const reorderedTodos = updated.map((item, index) => ({
  _id: item._id,
  order: index
}));

      await axios.put(
        "http://localhost:3000/api/todo/reorder",
        { todos: reorderedTodos },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        }
      ).then((res) => {
          toast.success(`Todo set to ${newIndex + 1}`)
          fetchData()
      }).catch((error) => {
          toast.error(error.response.data.message)
      })
      };

    return (
        <>

            <div className="main_cont flex flex-col items-center justify-center">

                <div className="inner_cont flex flex-col items-center justify-center gap-4 p-2 rounded-lg w-1/2 mt-10 mb-10">

                    <h1 className="text-2xl font-bold">Todo List</h1>

                    

                    <div className="form_cont flex flex-col gap-2">

                            <input type="text" value={input} onChange={(e) => setInput(e.target.value)} className="p-1 rounded-lg outline" placeholder="Title"/>
                            <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} className="p-1 rounded-lg outline" placeholder="Description"/>
                            <select value={priority} onChange={(e) => setPriority(e.target.value)} className="p-1 rounded-lg outline">
                                <option value="high">High</option>
                                <option value="medium">Medium</option>
                                <option value="low">Low</option>
                            </select>
                            <input type="date" value={expireAt} onChange={(e) => setExpireAt(e.target.value)} className="p-1 rounded-lg outline" placeholder="Expire At"/>
                            <button onClick={handleTodoAdd} className="outline p-1 rounded-lg bg-green-400 text-white">Add Todo</button>

                    </div>

                </div>

                      <div className="todo_cont w-1/2">

                            <div className="inner_todo_cont flex flex-col gap-1 mb-10">
                                
                                <DndContext
                                    collisionDetection={closestCenter}
                                    onDragStart={handleDragStart}
                                    onDragEnd={handleDragEnd}
                                  >
                                    <SortableContext
                                      items={todo.map((item) => item._id)}
                                      strategy={verticalListSortingStrategy}
                                    >
                                      <div className="flex flex-col gap-2">
                                        {todo.map((item) => (
                                          <SortableItem
                                            key={item._id}
                                            item={item}
                                            handleUpdate={handleUpdate}
                                            handleDelete={handleDelete}
                                          />
                                        ))}
                                      </div>
                                    </SortableContext>
                                  </DndContext>
                            </div>

                    </div>

            </div>

            
            <MyVerticallyCenteredModal
            show={modalShow}
            onHide={() => setModalShow(false)}
            edittext={edittext}
            setEdittext={setEdittext}
            editdescription={editdescription}
            setEditdescription={setEditdescription}
            handleSaveUpdate={() => handleSaveUpdate()}
            editpriority={editpriority}
            setEditpriority={setEditpriority}
            editexpireAt={editexpireAt}
            setEditexpireAt={setEditexpireAt}
            />


        </>
    )
}

export default Todo
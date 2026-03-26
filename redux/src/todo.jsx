import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import axios from "axios";
import { toast } from "react-toastify";
import { motion, AnimatePresence } from "framer-motion";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
  defaultDropAnimationSideEffects,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

// UI Components
import Button from "./components/ui/Button";
import Input, { Select } from "./components/ui/Input";
import Card, { CardContent } from "./components/ui/Card";
import Badge from "./components/ui/Badge";
import Modal from "./components/ui/Modal";
import Skeleton from "./components/ui/Skeleton";
import EmptyState from "./components/ui/EmptyState";

const API_URL = "http://localhost:3000/api/todo";

const getPriorityVariant = (priority) => {
  switch (priority) {
    case "high": return "danger";
    case "medium": return "warning";
    case "low": return "success";
    default: return "gray";
  }
};

const getTimeRemaining = (expireAt) => {
  const diff = new Date(expireAt) - new Date();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

  if (diff < 0) return { label: "Expired", variant: "danger" };
  if (days === 0) return { label: `${hours}h`, variant: "warning" };
  return { label: `${days}d ${hours}h`, variant: "success" };
};

const SortableItem = ({ item, onUpdate, onDelete }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: item._id });

  const style = {
    transform: CSS.Translate.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    zIndex: isDragging ? 1 : 0,
  };

  const timeData = getTimeRemaining(item.expireAt);

  return (
    <div ref={setNodeRef} style={style} className="touch-none">
      <Card className={`group mb-3 ${isDragging ? "ring-2 ring-indigo-500 shadow-xl" : ""}`}>
        <CardContent className="p-4 flex items-center gap-4">
          <div 
            {...attributes} 
            {...listeners} 
            className="cursor-grab active:cursor-grabbing p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded text-gray-400 group-hover:text-gray-600 transition-colors"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8h16M4 16h16" />
            </svg>
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h4 className="text-sm font-semibold text-gray-900 dark:text-gray-100 truncate">
                {item.title}
              </h4>
              <Badge variant={getPriorityVariant(item.priority)} className="capitalize">
                {item.priority}
              </Badge>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2">
              {item.description}
            </p>
          </div>

          <div className="flex flex-col items-end gap-2 shrink-0">
            <Badge variant={timeData.variant}>
              {timeData.label}
            </Badge>
            <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => onUpdate(item._id)}
                className="h-8 w-8 p-0"
              >
                <svg className="h-4 w-4 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </Button>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => onDelete(item._id)}
                className="h-8 w-8 p-0"
              >
                <svg className="h-4 w-4 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-4v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

const Todo = () => {
  const [todo, setTodo] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Form state
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "low",
    expireAt: ""
  });

  // Edit state
  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({
    title: "",
    description: "",
    priority: "low",
    expireAt: ""
  });
  const [modalShow, setModalShow] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const fetchData = async () => {
    try {
      const response = await axios.get(API_URL, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
      });
      setTodo(response.data);
    } catch (error) {
      toast.error("Error fetching todos");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditData(prev => ({ ...prev, [name]: value }));
  };

  const handleAddTodo = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.description || !formData.expireAt) {
      toast.error("Please fill all the fields");
      return;
    }

    setIsSubmitting(true);
    try {
      await axios.post(API_URL, formData, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
      });
      toast.success("Todo added successfully");
      setFormData({ title: "", description: "", priority: "low", expireAt: "" });
      fetchData();
    } catch (error) {
      toast.error("Error adding todo");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEditClick = (id) => {
    const item = todo.find((t) => t._id === id);
    setEditId(id);
    setEditData({
      title: item.title,
      description: item.description,
      priority: item.priority,
      expireAt: item.expireAt
    });
    setModalShow(true);
  };

  const handleSaveUpdate = async () => {
    try {
      await axios.put(`${API_URL}/${editId}`, editData, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
      });
      toast.success("Todo updated successfully");
      setModalShow(false);
      fetchData();
    } catch (error) {
      toast.error("Error updating todo");
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
      });
      toast.success("Todo deleted successfully");
      fetchData();
    } catch (error) {
      toast.error("Error deleting todo");
    }
  };

  const handleDragEnd = async (event) => {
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

    try {
      await axios.put(`${API_URL}/reorder`, { todos: reorderedTodos }, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
      });
      toast.success("Order saved");
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || "Error reordering");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Sidebar / Form */}
        <div className="lg:col-span-4 sticky top-12">
          <Card className="p-6">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Task Planner</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">Create and organize your daily work.</p>
            </div>

            <form onSubmit={handleAddTodo} className="space-y-4">
              <Input
                label="Task Title"
                placeholder="What needs to be done?"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
              />
              <Input
                label="Description"
                placeholder="Add more details..."
                name="description"
                value={formData.description}
                onChange={handleInputChange}
              />
              <div className="grid grid-cols-2 gap-4">
                <Select
                  label="Priority"
                  name="priority"
                  value={formData.priority}
                  onChange={handleInputChange}
                  options={[
                    { label: "Low", value: "low" },
                    { label: "Medium", value: "medium" },
                    { label: "High", value: "high" },
                  ]}
                />
                <Input
                  label="Deadline"
                  type="date"
                  name="expireAt"
                  value={formData.expireAt}
                  onChange={handleInputChange}
                />
              </div>
              <Button 
                type="submit" 
                className="w-full" 
                isLoading={isSubmitting}
              >
                Create Task
              </Button>
            </form>
          </Card>
        </div>

        {/* Board / List */}
        <div className="lg:col-span-8">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Tasks</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {todo.length} task{todo.length !== 1 ? 's' : ''} remaining
              </p>
            </div>
          </div>

          <div className="relative">
            {isLoading ? (
              <div className="space-y-4">
                {[1, 2, 3].map(i => (
                  <Skeleton key={i} className="h-24 w-full" />
                ))}
              </div>
            ) : todo.length > 0 ? (
              <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={handleDragEnd}
              >
                <SortableContext
                  items={todo.map((item) => item._id)}
                  strategy={verticalListSortingStrategy}
                >
                  <div className="flex flex-col">
                    <AnimatePresence mode="popLayout">
                      {todo.map((item) => (
                        <motion.div
                          key={item._id}
                          layout
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 20 }}
                          transition={{ duration: 0.2 }}
                        >
                          <SortableItem
                            item={item}
                            onUpdate={handleEditClick}
                            onDelete={handleDelete}
                          />
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                </SortableContext>
              </DndContext>
            ) : (
              <EmptyState />
            )}
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      <Modal
        show={modalShow}
        onHide={() => setModalShow(false)}
        title="Edit Task"
        footer={
          <>
            <Button variant="secondary" onClick={() => setModalShow(false)}>Cancel</Button>
            <Button onClick={handleSaveUpdate}>Save Changes</Button>
          </>
        }
      >
        <div className="space-y-4">
          <Input
            label="Title"
            name="title"
            value={editData.title}
            onChange={handleEditChange}
          />
          <Input
            label="Description"
            name="description"
            value={editData.description}
            onChange={handleEditChange}
          />
          <div className="grid grid-cols-2 gap-4">
            <Select
              label="Priority"
              name="priority"
              value={editData.priority}
              onChange={handleEditChange}
              options={[
                { label: "Low", value: "low" },
                { label: "Medium", value: "medium" },
                { label: "High", value: "high" },
              ]}
            />
            <Input
              label="Deadline"
              type="date"
              name="expireAt"
              value={editData.expireAt ? new Date(editData.expireAt).toISOString().split("T")[0] : ""}
              onChange={handleEditChange}
            />
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Todo;
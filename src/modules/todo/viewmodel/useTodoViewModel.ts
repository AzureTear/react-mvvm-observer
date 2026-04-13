import { useState } from "react";
import { useTodos } from "../../../store/TodoStore"
import { todoService } from "../service/todoService";

export const useTodoViewModel = () => {
    const {todos, addTodo, removeTodo } = useTodos();
    const [text, setTex] = useState("");

    const createTodo = () => {
        if (!text) return;

        const newTodo = todoService.create(text);
        addTodo(newTodo);
        setTex("");
    };

    return{
        todos,
        text,
        setTex,
        createTodo,
        removeTodo,
    };
};
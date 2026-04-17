import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"
import type { CreateTodoDto, Todo } from "../model/Todo";

const API_URL = "https://spring-boot-design-patterns.onrender.com"


export const todoService = {
    create(text: string) {
        return{
            id: Date.now(),
            text,
        };
    },
};
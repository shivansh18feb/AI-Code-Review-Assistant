package com.shivansh.backend.exception;

public class OllamaUnavailableException extends RuntimeException{

    public OllamaUnavailableException(String message){
        super(message);
    }
}
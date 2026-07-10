package com.shivansh.backend.exception;

public class CodeFileNotFoundException extends RuntimeException{
    public CodeFileNotFoundException(String message){
        super(message);
    }
}

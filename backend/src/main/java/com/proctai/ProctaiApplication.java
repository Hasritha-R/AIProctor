package com.proctai;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableAsync;
@SpringBootApplication @EnableAsync
public class ProctaiApplication {
    public static void main(String[] args) { SpringApplication.run(ProctaiApplication.class, args); }
}

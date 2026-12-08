package com.hookflow;

import io.quarkus.test.junit.QuarkusTest;
import org.junit.jupiter.api.Test;

import static io.restassured.RestAssured.given;
import static org.hamcrest.CoreMatchers.is;

@QuarkusTest
class GreetingResourceTest {

    @Test
    void testHelloEndpoint() {
        given()
                .when().get("/hello")
                .then()
                .statusCode(200)
                .body("message", is("Hello from Hookflow"));
    }

    @Test
    void testGreetEndpoint() {
        given()
                .contentType("application/json")
                .body("{\"name\":\"Hookflow\"}")
                .when().post("/hello")
                .then()
                .statusCode(200)
                .body("message", is("Hello, Hookflow"));
    }

    @Test
    void testGreetEndpointRejectsBlankName() {
        given()
                .contentType("application/json")
                .body("{\"name\":\"\"}")
                .when().post("/hello")
                .then()
                .statusCode(400);
    }

    @Test
    void testOpenApiEndpoint() {
        given()
                .when().get("/openapi")
                .then()
                .statusCode(200);
    }
}

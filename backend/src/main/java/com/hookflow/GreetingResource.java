package com.hookflow;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.ws.rs.Consumes;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.POST;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.MediaType;
import org.eclipse.microprofile.openapi.annotations.Operation;
import org.eclipse.microprofile.openapi.annotations.tags.Tag;

@Path("/hello")
@Tag(name = "Greeting", description = "Basic greeting endpoint")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class GreetingResource {

    public record Greeting(String message) {
    }

    public record GreetingRequest(@NotBlank(message = "name must not be blank") String name) {
    }

    @GET
    @Operation(summary = "Returns a default greeting")
    public Greeting hello() {
        return new Greeting("Hello from Hookflow");
    }

    @POST
    @Operation(summary = "Returns a greeting for the given name")
    public Greeting greet(@Valid GreetingRequest request) {
        return new Greeting("Hello, " + request.name());
    }
}

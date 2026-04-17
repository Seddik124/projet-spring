package com.votreecole.projet_spring.security;

import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
@EnableWebSecurity
@RequiredArgsConstructor
public class SecurityConfig {

    private final JwtFilter jwtFilter;

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
                .csrf(csrf -> csrf.disable())
                .sessionManagement(session ->
                        session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .authorizeHttpRequests(auth -> auth

                        // Swagger — accès public
                        .requestMatchers(
                                "/swagger-ui/**",
                                "/swagger-ui.html",
                                "/v3/api-docs/**",
                                "/swagger-resources/**",
                                "/webjars/**"
                        ).permitAll()

                        // Routes publiques — pas besoin de token
                        .requestMatchers("/api/auth/**").permitAll()

                        // Routes ADMIN seulement
                        .requestMatchers(HttpMethod.GET, "/api/utilisateurs").hasRole("ADMIN")
                        .requestMatchers(HttpMethod.DELETE, "/api/utilisateurs/{id}").hasRole("ADMIN")

                        // Routes PROFESSEUR seulement
                        .requestMatchers(HttpMethod.POST, "/api/cours").hasRole("PROFESSEUR")
                        .requestMatchers(HttpMethod.DELETE, "/api/cours/{id}").hasAnyRole("PROFESSEUR", "ADMIN")

                        // Routes ETUDIANT seulement
                        .requestMatchers(HttpMethod.POST, "/api/cours/rejoindre").hasRole("ETUDIANT")
                        .requestMatchers(HttpMethod.GET, "/api/cours/mes-inscriptions").hasRole("ETUDIANT")

                        // Routes PROFESSEUR seulement
                        .requestMatchers(HttpMethod.GET, "/api/cours/mes-cours").hasRole("PROFESSEUR")

                        // Tout le reste nécessite juste d'être connecté
                        .anyRequest().authenticated()
                )
                .addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}
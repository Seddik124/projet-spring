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
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.List;

@Configuration
@EnableWebSecurity
@RequiredArgsConstructor
public class SecurityConfig {

    private final JwtFilter jwtFilter;

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
                .cors(cors -> cors.configurationSource(corsConfigurationSource())) // Activer CORS avec configuration
                .csrf(csrf -> csrf.disable())
                .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .authorizeHttpRequests(auth -> auth

                        // Swagger — accès public
                        .requestMatchers(
                                "/swagger-ui/**",
                                "/swagger-ui.html",
                                "/v3/api-docs/**",
                                "/swagger-resources/**",
                                "/webjars/**")
                        .permitAll()

                        // Routes publiques — pas besoin de token
                        .requestMatchers("/api/auth/**").permitAll()

                        // Routes ADMIN seulement
                        .requestMatchers(HttpMethod.GET, "/api/utilisateurs").hasRole("ADMIN")
                        .requestMatchers(HttpMethod.DELETE, "/api/utilisateurs/{id}").hasRole("ADMIN")

                        // Routes PROFESSEUR seulement
                        .requestMatchers(HttpMethod.POST, "/api/cours").hasRole("PROFESSEUR")
                        .requestMatchers(HttpMethod.DELETE, "/api/cours/{id}").hasAnyRole("PROFESSEUR", "ADMIN")
                        .requestMatchers(HttpMethod.POST, "/api/cours/{coursId}/materials").hasRole("PROFESSEUR")

                        // Routes ETUDIANT seulement
                        .requestMatchers(HttpMethod.POST, "/api/cours/rejoindre").hasRole("ETUDIANT")
                        .requestMatchers(HttpMethod.GET, "/api/cours/mes-inscriptions").hasRole("ETUDIANT")

                        // Routes PROFESSEUR seulement
                        .requestMatchers(HttpMethod.GET, "/api/cours/mes-cours").hasRole("PROFESSEUR")

                        // Publications - accessible à tous les utilisateurs connectés
                        .requestMatchers("/api/publications/**").authenticated()
                        .requestMatchers("/api/posts/**").authenticated()

                        // Commentaires - accessible à tous les utilisateurs connectés
                        .requestMatchers("/api/publications/*/commentaires/**").authenticated()
                        .requestMatchers("/api/posts/*/comments/**").authenticated()

                        // Tout le reste nécessite juste d'être connecté
                        .anyRequest().authenticated())
                .addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();
        // Utiliser allowedOriginPatterns au lieu de allowedOrigins pour autoriser *
        // avec credentials
        configuration.setAllowedOriginPatterns(List.of("*"));
        configuration.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));
        configuration.setAllowedHeaders(List.of("*"));
        configuration.setAllowCredentials(true);
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration);
        return source;
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}
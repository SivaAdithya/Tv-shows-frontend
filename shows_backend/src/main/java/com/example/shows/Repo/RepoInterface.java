package com.example.shows.Repo;


import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.example.shows.Model.ShowEntity;

@Repository
public interface RepoInterface extends JpaRepository<ShowEntity, Integer> {

	@Query("SELECT s FROM ShowEntity s WHERE LOWER(s.showName) LIKE LOWER(CONCAT('%', :name ,'%'))")
	public ShowEntity getShowByName(String name);
	
}
